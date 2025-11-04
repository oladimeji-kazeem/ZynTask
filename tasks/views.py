from rest_framework import viewsets, permissions
from .models import Task
from .serializers import TaskSerializer

class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated]

    # Return only tasks owned by the logged-in user
    def get_queryset(self):
        return Task.objects.filter(owner=self.request.user)

    # Automatically assign the logged-in user as the owner
    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
