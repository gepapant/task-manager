from django.shortcuts import render
from rest_framework import generics #prebuilt API
from .models import Task
from .serializers import TasksSerializer

class CreateTask(generics.ListCreateAPIView): # with this you can list and create tasks
    queryset = Task.objects.all() # like SQL wanting to return all the objects 
    serializer_class = TasksSerializer

class RetrieveTask(generics.RetrieveAPIView):
    queryset = Task.objects.all()
    serializer_class = TasksSerializer


