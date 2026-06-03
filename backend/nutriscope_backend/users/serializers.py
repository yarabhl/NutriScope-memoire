from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'email', 'username', 'role', 'phone', 'wilaya', 'address', 'producer_name', 'producer_verified', 'name', 'first_name', 'last_name']
        read_only_fields = ['id', 'producer_verified', 'name']

    def get_name(self, obj):
        if obj.role == 'producer' and obj.producer_name:
            return obj.producer_name
        full_name = f"{obj.first_name} {obj.last_name}".strip()
        return full_name if full_name else obj.email

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['email', 'username', 'password', 'role', 'phone', 'wilaya', 'address', 'producer_name']

    def validate(self, attrs):
        email = attrs.get('email', '').strip().lower()
        attrs['email'] = email
        attrs['username'] = email
        if User.objects.filter(email__iexact=email).exists() or User.objects.filter(username__iexact=email).exists():
            raise serializers.ValidationError({"email": "Cet email est déjà utilisé."})
        return attrs

    def create(self, validated_data):
        user = User.objects.create_user(
            email=validated_data['email'],
            username=validated_data['email'],
            password=validated_data['password'],
            role=validated_data.get('role', 'client'),
            phone=validated_data.get('phone', ''),
            wilaya=validated_data.get('wilaya', ''),
            address=validated_data.get('address', ''),
            producer_name=validated_data.get('producer_name', '')
        )
        return user
