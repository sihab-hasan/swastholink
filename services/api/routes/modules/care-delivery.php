<?php

declare(strict_types=1);

use App\Modules\CareDelivery\Appointments\Controllers\AppointmentController;
use App\Modules\CareDelivery\Scheduling\Controllers\ScheduleController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth:web', 'account.active', 'throttle:api', 'transactional'])->whereUuid('id')->group(function (): void {
    Route::get('/schedules', [ScheduleController::class, 'index']);
    Route::get('/schedules/{id}', [ScheduleController::class, 'index']);
    Route::post('/schedules', [ScheduleController::class, 'store']);
    Route::patch('/schedules/{id}', [ScheduleController::class, 'update']);
    Route::get('/appointments', [AppointmentController::class, 'index']);
    Route::get('/appointments/{id}', [AppointmentController::class, 'index']);
    Route::post('/appointments', [AppointmentController::class, 'store']);
    Route::post('/appointments/{id}/confirm', [AppointmentController::class, 'transition'])->defaults('action', 'confirm');
    Route::post('/appointments/{id}/reschedule', [AppointmentController::class, 'transition'])->defaults('action', 'reschedule');
    Route::post('/appointments/{id}/cancel', [AppointmentController::class, 'transition'])->defaults('action', 'cancel');
});
