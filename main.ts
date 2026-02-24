/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Devon
 * Created on: Feb 2026
 * This program reads the temperature in kelvin. 
*/

basic.clearScreen()
basic.showIcon(IconNames.Happy)

let temperatureInCelcius: number
let temperatureInKelvin: number

//when A is pressed 
input.onButtonPressed(Button.A, function () {
    
    //gets the temperature value
    temperatureInCelcius = input.temperature()
    temperatureInKelvin = Math.round(temperatureInCelcius + 273.15)
    
    //displays the actual message 
    basic.clearScreen()
    basic.showString('The temperature is' + temperatureInKelvin.toString() + ' K')

    //resets the program
    basic.clearScreen()
    basic.showIcon(IconNames.Happy)
    basic.pause(1000)
})
