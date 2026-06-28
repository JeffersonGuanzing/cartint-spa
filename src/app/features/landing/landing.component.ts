import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { CarouselModule } from 'primeng/carousel';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, CardModule, CarouselModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent {
  services = [
    {
      name: 'Carbon Tint Series',
      description: 'Superior UV protection with a matte black finish. Non-fading and signal friendly.',
      price: 2500,
      icon: 'pi pi-sun',
      duration: '2-3 Hours'
    },
    {
      name: 'Ceramic Pro Series',
      description: 'Maximum heat rejection and clarity. Advanced nano-ceramic technology.',
      price: 4500,
      icon: 'pi pi-shield',
      duration: '3-4 Hours'
    },
    {
      name: 'Security Film',
      description: 'Strengthens your windows against break-ins while providing premium tinting.',
      price: 6000,
      icon: 'pi pi-lock',
      duration: '4-5 Hours'
    }
  ];

  vehicleTypes = [
    { name: 'Sedan', icon: 'pi pi-car', multiplier: '1.0x' },
    { name: 'SUV / Crossover', icon: 'pi pi-car', multiplier: '1.2x' },
    { name: 'Truck / Pickup', icon: 'pi pi-car', multiplier: '1.3x' },
    { name: 'Luxury / Sport', icon: 'pi pi-car', multiplier: '1.5x' }
  ];

  howItWorks = [
    { title: 'Select Service', desc: 'Choose the tint package that fits your needs.', icon: 'pi pi-list' },
    { title: 'Choose Vehicle', desc: 'Tell us about your car for accurate pricing.', icon: 'pi pi-car' },
    { title: 'Pick a Date', desc: 'Select a convenient time at our service center.', icon: 'pi pi-calendar' },
    { title: 'Drive Away', desc: 'Enjoy your new tint and professional finish.', icon: 'pi pi-check-circle' }
  ];

  testimonials = [
    { name: 'Mateo Santos', location: 'Quezon City', rating: 5, comment: 'Sobrang ganda ng service! The ceramic tint keeps my car so much cooler in this Metro Manila heat.', car: 'Toyota Vios' },
    { name: 'Isabella Reyes', location: 'Makati City', rating: 5, comment: 'Professional staff and the finish is flawless. Really worth the investment for the UV protection.', car: 'Mitsubishi Montero Sport' },
    { name: 'Miguel Cruz', location: 'BGC, Taguig', rating: 4, comment: 'Great quality film. The online booking system was super easy to use and they finished on time.', car: 'Ford Ranger' }
  ];
}
