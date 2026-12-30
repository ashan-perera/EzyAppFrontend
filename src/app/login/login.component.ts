import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ApiService } from '../services/api.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  currentTime: string = '';
  imageSrc: string = ''; // Holds the image URL 
  currentYear = new Date().getFullYear();



  public loginform!: UntypedFormGroup;

  constructor(private formBuilder: UntypedFormBuilder,
    private http: HttpClient,
    private router: Router,
    private apiService: ApiService,
    private spinner: NgxSpinnerService) {

  }

  ngOnInit(): void {
    this.loginform = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });

    this.checkDateRange();
    setInterval(() => this.checkDateRange(), 1000); // Update every second

  }

  checkDateRange(): void {
    const now = new Date();
    this.currentTime = now.toLocaleString();

    const currentYear = now.getFullYear(); // 🔥 dynamic year

    const startDate = new Date(currentYear, 3, 1, 0, 0, 0);
    const endDate = new Date(currentYear, 3, 30, 23, 59, 59);

    const startDate2 = new Date(currentYear, 4, 1, 0, 0, 0);
    const endDate2 = new Date(currentYear, 4, 31, 23, 59, 59);

    const startDate3 = new Date(currentYear, 11, 1, 0, 0, 0);
    const endDate3 = new Date(currentYear, 11, 31, 23, 59, 59);

    if (now >= startDate && now <= endDate) {
      this.imageSrc = "https://i.ibb.co/W48jy5vZ/New-year.png";
    } else if (now >= startDate2 && now <= endDate2) {
      this.imageSrc = "https://i.ibb.co/CKMPthVH/Vesak.png";
    } else if (now >= startDate3 && now <= endDate3) {
      this.imageSrc = "https://i.ibb.co/x9y9tD7/Life-Chrismes.png";
    } else {
      this.imageSrc = "https://i.ibb.co/NSpgrS1/life.png";
    }
  }

  // checkDateRange(): void {
  //   const now = new Date();
  //   this.currentTime = now.toLocaleString();

  //   // Set custom date range (YYYY, MM (0-based), DD, HH, MM, SS)
  //   const startDate = new Date(2025, 3, 1, 0, 0, 0); // April 1, 2025, 10:00 AM
  //   const endDate = new Date(2025, 3, 30, 23, 59, 59);  // April 10, 2025, 6:00 PM

  //   const startDate2 = new Date(2025, 4, 1, 0, 0, 0);  //May 1, 2025, 12:00 AM
  //   const endDate2 = new Date(2025, 4, 31, 23, 59, 59);  //May 31, 2025, 11:59 PM

  //   const startDate3 = new Date(2025, 11, 1, 0, 0, 0);  //December 1, 2025, 12:00 AM
  //   const endDate3 = new Date(2025, 11, 31, 23, 59, 59);  //December 31, 2025, 11:59 PM

  //   // console.log("Current Time:", now);
  //   // console.log("Start Date:", startDate,startDate2,startDate3);
  //   // console.log("End Date:", endDate,endDate2,endDate3);

  //   // Change image based on the date range
  //   if (now >= startDate && now <= endDate) {
  //     this.imageSrc = "https://i.ibb.co/W48jy5vZ/New-year.png"; // Image for the valid date range
  //   } else if (now >= startDate2 && now <= endDate2) {
  //     this.imageSrc = "https://i.ibb.co/CKMPthVH/Vesak.png"; // Second image for another time frame
  //   } else if (now >= startDate3 && now <= endDate3) {
  //     this.imageSrc = "https://i.ibb.co/x9y9tD7/Life-Chrismes.png"; // Second image for another time frame
  //   } else {
  //     this.imageSrc = "https://i.ibb.co/NSpgrS1/life.png"; // Default image outside the range
  //   }
  // }

  login(): void {
    this.spinner.show();

    let username = this.loginform.value.username;
    let password = this.loginform.value.password;

    this.spinner.hide();

    this.apiService.login(username, password).subscribe(async (data: any) => {

      //const { value: formValues } =  await Swal.fire({
      // title: "Enter Your Branch & Reagion",
      // allowOutsideClick: false,
      // html: `
      // <label>Branch</label>
      // <input id="swal-input1" class="swal2-input">
      // <label>Region</label>
      // <input id="swal-input2" class="swal2-input">
      // `,
      // focusConfirm: false,
      // preConfirm: () => {
      //   return [
      //     // document.getElementById("swal-input1").value,
      //     // document.getElementById("swal-input2").value
      //   ];
      // }
      //});
      // if (formValues) {
      //   Swal.fire(JSON.stringify(formValues));
      // }
      //this.loginform.reset();
      Swal.fire({
        icon: 'success',
        title: 'You are successfully logged in',
        text: 'Have a Nice Day',
        footer: 'Thank You',
        timer: 1500
      })
      this.router.navigate(['/employee'])
      localStorage.setItem('user', JSON.stringify(data));
    },
      error => {
        Swal.fire({
          icon: 'error',
          //title: 'කරුණාකර මුරපදය සඳහා පරිශීලක නාමය භාවිතා කරන්න. கடவுச்சொல்லுக்கு பயனர் பெயரைப் பயன்படுத்தவும்.',
          title: 'Invalid Username or Password',
          text: 'Please Check the Username and Password are Correct',
          footer: `
            <p style="color: red; font-weight: bold; font-size:25px; animation: blink 1s infinite;">
              Please Contact Us
            </p>
            <p style="color: #545454; font-weight: bold; font-size:20px;"> 0710233087 ( Dinith )</p>
            <p style="color: #545454; font-weight: bold; font-size:20px;"> 0703041703 ( Upul )</p>
            <style>
              @keyframes blink {
              0%   { opacity: 1; }
              50%  { opacity: 0; }
              100% { opacity: 1; }
            }
          </style>
        `
        })
      });

  }


  // login() {
  //   this.http.get<any>('http://172.20.11.164:504/UserLogin').subscribe(
  //     (res) => {
  //       const user = res.find((a: any) => {
  //         console.log("ffff"+a.username+"   "+this.loginform.value.username)
  //        // if(a.username===this.loginform.value.username && a.password===this.loginform.value.password)
  //         if(a.username===this.loginform.value.username )

  //         {

  //        // console.log(res);
  //        console.log("checkkk"+this.loginform.value.username+"  "+this.loginform.value.password)

  //         return a.username === this.loginform.value.username && this.loginform.value.password
  //         }


  //       });
  //       if (user) {
  //         //alert("Login Successfull")
  //         Swal.fire(
  //           'Login Successfull',
  //           'Have a nice Day !',
  //           'success'
  //         )
  //         //this.loginform.reset();
  //         this.router.navigate(['/employee'])
  //       } else {

  //           Swal.fire({
  //             icon: 'error',
  //             title: 'User not found',
  //             text: 'Something went wrong!',
  //             footer: 'Please Contact Us'
  //             //footer: '<a href="">Why do I have this issue?</a>'
  //           })

  //         //alert('User not found');
  //       }


  //     },
  //     (err) =>
  //       Swal.fire({
  //         icon: 'error',
  //         title: 'Oops...',
  //         text: 'Something went wrong!',
  //         footer: '<a href="">Why do I have this issue?</a>'
  //       })
  //   );
  // }
}
