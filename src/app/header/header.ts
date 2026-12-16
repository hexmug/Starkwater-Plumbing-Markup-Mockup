import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AfterViewInit } from '@angular/core';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header implements AfterViewInit {
  ngAfterViewInit(): void {
    const burgerMenu = document.querySelector(".burger-menu")
    
    const burgerButton = document.querySelector("#burgerMenuBtn")
    burgerButton?.addEventListener("click", ()=>{
      burgerMenu?.classList.add("active")
    })

    const burgerClose = document.querySelector("#closeBurgerMenuBtn")
    burgerClose?.addEventListener("click", ()=>{
      burgerMenu?.classList.remove("active")
    })

    const linkBtns = document.querySelectorAll("li")
    linkBtns.forEach((l)=>{
      l.addEventListener("click", ()=>{
        burgerMenu?.classList.remove("active")
      })
    })
  }
}
