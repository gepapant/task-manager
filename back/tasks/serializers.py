from rest_framework import serializers #serilazier tools from REST frameworks so python can translate this to JSON
from .models import Task

class TasksSerializer(serializers.ModelSerializer):

    class Meta:
        model = Task
        fields = '__all__' 
