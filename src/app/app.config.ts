import { ApplicationConfig, provideZoneChangeDetection, importProvidersFrom } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { LucideAngularModule, Brain, Menu, X, TrendingUp, Code, Lightbulb, Award, Database, Cog, Eye, Globe, ChartBar, ExternalLink, Github, GraduationCap, Calendar, MapPin, Send, Mail, Phone, Linkedin, ArrowUp } from 'lucide-angular';


export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideAnimationsAsync(),
    importProvidersFrom(
      LucideAngularModule.pick({
        Brain, Menu, X, TrendingUp, Code, Lightbulb, Award, Database,
        Cog, Eye, Globe, ChartBar, ExternalLink, Github,
        GraduationCap, Calendar, MapPin, Send, Mail, Phone,
        Linkedin, ArrowUp
      })
    )
  ]
};
