import React from 'react'
import DashboardLayout from './layout/DashboardLayout'

function PatientDashboard() {
  return (
   
      <div>Patient Dashboard</div>

  )
}

export default PatientDashboard

// Patient Dashboard Pages
// Patient overview Page = path (patient/)
export function PatientOverview() {
  return (
    <>
    <h1>Patient Overview</h1>
    </>
  )
}
// Patient Appointment Page = path (/patient/appointment)
export function PatientAppointments() {
  return (
    <>
    <h1>Patient Appointments</h1>
    </>
  )
}

// patients Notes = path (/patient/notes)
export function patientNotes(){
  return (
    <>
    <h1>Patient Notes</h1>
    </>
  )
}
// Patient Payments = path (/patient/payments)
export function patientPayments(){
  return (
    <>
    <h1>Patient Payments</h1>
    </>
  )
}