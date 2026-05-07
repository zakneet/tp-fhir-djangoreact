from django.contrib import admin
from .models import Patient, Observation

@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):
    list_display = ('identifier', 'family_name', 'given_name', 'gender', 'birth_date', 'created_at')
    search_fields = ('family_name', 'given_name', 'identifier')
    list_filter = ('gender',)
    readonly_fields = ('identifier', 'created_at', 'updated_at')
    date_hierarchy = 'created_at'
    list_per_page = 20
    
    fieldsets = (
        ('Identité', {
            'fields': ('identifier', 'family_name', 'given_name', 'gender', 'birth_date')
        }),
        ('Métadonnées', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )

@admin.register(Observation)
class ObservationAdmin(admin.ModelAdmin):
    list_display = ('id', 'patient', 'observation_type', 'value', 'unit', 'effective_date')
    search_fields = ('observation_type', 'patient__family_name', 'patient__identifier')
    list_filter = ('observation_type', 'effective_date')
    readonly_fields = ('created_at',)
    date_hierarchy = 'effective_date'
    list_per_page = 20
    autocomplete_fields = ['patient']

    fieldsets = (
        ('Informations Médicales', {
            'fields': ('patient', 'observation_type', 'value', 'unit', 'effective_date')
        }),
        ('Métadonnées', {
            'fields': ('created_at',),
            'classes': ('collapse',)
        }),
    )
