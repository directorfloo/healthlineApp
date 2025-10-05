class queue {
    constructor(){
    this.patients = [];
    this.nextPatientId = 1;
    }
    addPatient(name, priority = "Normal"){
        const patient = {
      id: this.nextPatientId++,
      name: name ,
      priority: priority,
      status: "Waiting"
        }
        this.patients.push(patient)
        return patient
     }
     get patientList() {
    return this.patients;
  }
  get nextPatient() {
    let emergency = this.patients
    for(let counter = 0; counter < this.patients; counter++) {
        if(emergency){
            return emergency
        } else {
            return "waiting"
        }
    }
}
  set callNext(status) {
  let next = this.nextPatient;

  if (!next) {
    throw new Error("No patient on the Queue");
  } else {
    
    console.log("Next patient:", next.name);
  }

  
  if (status === "seen") {
    next.status = "seen";
   
  }

  if (status === "Reschedule") {
    next.status = "Reschedule";
   
  }

  if (status === "No-Show") {
    next.status = "No-Show";
   
  }
}

}

