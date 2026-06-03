from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

User = get_user_model()

class UserAuthTests(APITestCase):

    def setUp(self):
        self.register_url = reverse('register')
        self.login_url = reverse('token_obtain_pair')
        self.me_url = reverse('current_user')
        
        self.username = "JeanProducer"
        self.email = "producer@nutriscope.dz"
        self.password = "Secr3tP@ssword!"
        self.role = "producer"
        
        # Create a pre-existing user for login and profile tests
        self.user = User.objects.create_user(
            username=self.username,
            email=self.email,
            password=self.password,
            role=self.role
        )

    def test_registration_success(self):
        """Ensure a new user can be successfully registered via POST"""
        data = {
            "email": "newclient@nutriscope.dz",
            "username": "NewClient",
            "password": "Password123!",
            "role": "client",
            "phone": "0550123456",
            "wilaya": "Alger"
        }
        response = self.client.post(self.register_url, data, format='json')
        if response.status_code != status.HTTP_201_CREATED:
            print("REGISTRATION FAILED DETAILS:", response.data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(User.objects.filter(email="newclient@nutriscope.dz").count(), 1)

    def test_login_success(self):
        """Ensure existing user can obtain JWT token pair with valid credentials"""
        data = {
            "email": self.email,
            "password": self.password
        }
        response = self.client.post(self.login_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)
        self.assertIn('refresh', response.data)

    def test_login_fail_invalid_password(self):
        """Ensure login fails with 401 Unauthorized when password is wrong"""
        data = {
            "email": self.email,
            "password": "wrongpassword"
        }
        response = self.client.post(self.login_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_login_fail_nonexistent_user(self):
        """Ensure login fails with 401 Unauthorized for nonexistent emails"""
        data = {
            "email": "nonexistent@fake.com",
            "password": "somepassword"
        }
        response = self.client.post(self.login_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_me_endpoint_requires_auth(self):
        """Ensure /api/auth/me/ returns 401 Unauthorized when no token is supplied"""
        response = self.client.get(self.me_url)
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_me_endpoint_success_with_token(self):
        """Ensure /api/auth/me/ returns correct user data when valid JWT token is provided"""
        # First obtain the token
        login_data = {
            "email": self.email,
            "password": self.password
        }
        login_response = self.client.post(self.login_url, login_data, format='json')
        token = login_response.data['access']

        # Add JWT authorization header to client
        self.client.credentials(HTTP_AUTHORIZATION='Bearer ' + token)
        
        # Query /api/auth/me/
        response = self.client.get(self.me_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['email'], self.email)
        self.assertEqual(response.data['role'], self.role)
        self.assertEqual(response.data['username'], self.username)
