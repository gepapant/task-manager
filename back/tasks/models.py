from django.db import models

class Task(models.Model):

    TASK_STATUS = [
        ('open','Open'),
        ('in_progress','In Progress'),
        ('completed','Completed'),
    ]

    task_title = models.CharField(max_length=100)
    task_descrpt = models.TextField()
    task_stats = models.CharField(choices=TASK_STATUS, default="open", max_length=15)
    def __str__(self):
        return self.task_title  # To return the results normally

