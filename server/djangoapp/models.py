from django.db import models


class CarMake(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name


class CarModel(models.Model):
    TYPES = [("SEDAN", "Sedan"), ("SUV", "SUV"), ("WAGON", "Wagon")]
    car_make = models.ForeignKey(CarMake, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    dealer_id = models.IntegerField(default=0)
    type = models.CharField(max_length=10, choices=TYPES, default="SUV")
    year = models.IntegerField(default=2023)

    def __str__(self):
        return self.name
