

class doctor {
 
  constructor (name, department, address, contact,)   {
    this.name = name
    this.department = department
    this.contact = contact
    this.availability = true
    this.address = address
    this.Doctor = []
    this.nextDoctorId = 1;


  }
 get doctorName(){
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
get available() {
   return this.availability
}
set available(thisAvailable){
     if(thisAvailable === true){
        thisAvailable = true
        elsel
        thisAvailable = false
     }
     this.availability = thisAvailable

}
get addressName() {
    return this.address
}
get numberIdentification(){
    return this.nextDoctorId
}
set numberIdentification(numberId){
  if(!Number.isInteger(numberId)){
        throw new Error("contact must be integer") 
  }
  this.nextDoctorId = numberId
}
 addDoctor() {
    const doctor = {
      id: this.nextDoctorId++,
      name: this.name,
      department: this.department,
      address: this.address,
      contact: this.contact,
      availability: this.availability
    };
    this.Doctor.push(doctor);
    return doctor;
  }
}
module.exports = Doctor