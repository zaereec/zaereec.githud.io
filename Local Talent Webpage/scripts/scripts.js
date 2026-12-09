/*
Author: Zaeree Carvalho
File Name: script.js
Date: 12/07/2026
*/

//Hamburger menu function
function hamburger() {
	var menu = document.getElementById("menu-links");
	var logo = document.getElementById("Local Talent");
	if (menu.style.display === "block" && logo.style.display === "none") {
	menu.style.display = "none";
	logo.style.display = "block";
   }	
	else {
		menu.style.display = "block";
		logo.style.display = "none";
	}
}