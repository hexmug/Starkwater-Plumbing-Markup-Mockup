import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-about',
  styleUrl: './about.scss',
  templateUrl: './about.html',
})
export class About {
  whatWeOffer = [
    {
      id: 1,
      title: "INTEGRITY",
      description: "Honest service and transparent pricing built on four decades of community trust. We never cut corners."
    },
    {
      id: 2,
      title: "QUALITY",
      description: "Using superior materials and time-honored techniques handed down through generations for repairs that endure."
    },
    {
      id: 3,
      title: "RESPECT",
      description: "Treating every home with the same care and consideration we would give our own families."
    },
    {
      id: 4,
      title: "INTERACT",
      description: "Upfront, clear communication from the initial consultation until the final inspection is complete."
    },
  ]
}
