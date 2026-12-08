import { Component } from '@angular/core';
import { Footer } from '../../layout/footer/footer';
import { Navbar } from '../../layout/navbar/navbar';
import { AuthModal } from '../../shared/components/auth-modal/auth-modal';
import { AboutSection } from './sections/about-section/about-section';
import { HeroSection } from './sections/hero-section/hero-section';
import { PortfolioSection } from './sections/portfolio-section/portfolio-section';
import { ServicesSection } from './sections/services-section/services-section';

@Component({
  selector: 'app-landing-page',
  imports: [
    AboutSection,
    AuthModal,
    Footer,
    HeroSection,
    Navbar,
    PortfolioSection,
    ServicesSection,
  ],
  templateUrl: './landing-page.html',
})
export class LandingPage {}
