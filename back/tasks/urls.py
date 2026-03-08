from django.urls import path      
from .views import CreateTask, RetrieveTask


urlpatterns = [
    path('tasks/', CreateTask.as_view()), 
    path('tasks/<int:pk>/',RetrieveTask.as_view()), #int:pk for retieving single tasks and not all of them
]


