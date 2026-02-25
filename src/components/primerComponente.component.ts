import {Component} from '@angular/core';
import {FormControl,ReactiveFormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {debounceTime,map} from 'rxjs/operators';
import {Observable} from 'rxjs';
@Component({
    selector:'app-hijo',
    standalone:true,
    imports:[ReactiveFormsModule,CommonModule],
    templateUrl:'./primerComponente.html'
    
})export class primerComponente{
 edadControl = new FormControl('');
 esMayorDeEdad$!:Observable<boolean|null>;
 constructor(){
     this.esMayorDeEdad$ = this.edadControl.valueChanges.pipe(
         debounceTime(500),
         map(value=>{
             const edad =Number(value);
             if(value === '' || value === null || isNaN(edad)){
                 return null; 
             }
             return edad >= 18;
            
         })
     )
 }

}