

class Patient {
 
  constructor (name, department, address, contact, priority, reason)   {
    this.name = name
    this.department = department
    this.contact = contact
    this.priority = priority
    this.reason = reason
    this.address = address
    this.patient = []
    this.nextPatientId = 1;


  }
 get patientName(){
    return this.name
 }

get departmentName(){
    return this.department
}
get contactNumber(){
    return this.contact
}
set contactNumber(number){
    if(!Number.isInteger(number)){
        throw new Error("contact must be integer") 
    }
    this.contact = number
}
get patientPriority() {
   return this.priority
}
set patientPriority(emergency){
     if(emergency){
        this.priority = "Emergency"
     } else {
        this.priority = "Normal"
     }

}
get theReason(){
    return this.reason
}
get addressName() {
    return this.address
}
get numberIdentification(){
    return this.nextPatientId
}
set numberIdentification(numberId){
  if(!Number.isInteger(numberId)){
        throw new Error("Id must be integer") 
  }
  this.nextPatientId = numberId
}
 addDoctor() {
    const doctor = {
      id: this.nextDoctorId++,
      name: this.name,
      department: this.department,
      reason: this.reason,
      address: this.address,
      contact: this.contact,
      priority: this.priority
    };
    this.Doctor.push(doctor);
    return doctor;
  }
}
module.exports = Patient