export class Employee {
  id: number;
  firstName: string;
  lastName: string;
  emailAddress: string;

  constructor(id: number, firstName: string, lastName: string, emailAddress: string) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.emailAddress = emailAddress;
  }
}
