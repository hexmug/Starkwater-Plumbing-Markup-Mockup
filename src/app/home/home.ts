import { identifierName } from '@angular/compiler';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  cards = [
    {
      id: 1,
      title: "EMERGENCY REPAIRS",
      description: "Rapid response for burst pipes, severe leaks, and urgent drainage failures when you need us most.",
    },
    {
      id: 2,
      title: "PIPE INSTALLATION & REPIPING",
      description: "Comprehensive repiping services using durable materials to secure your home's water supply for decades.",
    },
    {
      id: 3,
      title: "DRAIN CLEANING",
      description: "Deep mechanical cleaning to clear stubborn blockages and prevent backflow in your kitchen or bathroom.",
    },
    {
      id: 4,
      title: "WATER HEATER SERVICES",
      description: "Maintenance, repair, and new installations for tankless and standard water heating systems.",
    },
    {
      id: 5,
      title: "FIXTURE INSTALLATION & REPAIR",
      description: "Elevating your home with expert installation of faucets, sinks, toilets, and custom shower valves.",
    },
    {
      id: 6,
      title: "WHOLE-HOUSE REPIPING",
      description: "Upgrade your home's plumbing with confidence! Our comprehensive Whole-House Repiping service guarantees improved water pressure and lasting quality throughout your entire home",
    },
  ]

  tribunals = [
    {
      id: 1,
      message: "“Starkwater handled our complete repiping project with utmost professionalism. The quality is self-evident.”",
      author: "ALISTAIR FINCH"
    },
    {
      id: 2,
      message: "“They arrived quickly for an emergency and fixed the issue faster than I thought possible. Truly reliable.”",
      author: "LÉONIE ALLARD"
    },
    {
      id: 3,
      message: "“Honest pricing and excellent work. It's clear they take pride in what they do. Highly recommended.”",
      author: "SOREN PETROVA"
    },
  ]
}
