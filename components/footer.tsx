'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { GraduationCap, Facebook, Instagram, Twitter, Youtube, Heart } from 'lucide-react'

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Classrooms', href: '#classrooms' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
]

const socialLinks = [
  { icon: Facebook, href: 'https://m.facebook.com/story.php?story_fbid=pfbid02CskqGk3GtdF84xJQz9JyGW1ddQUr16aHYvuqVZuAmo5RZeQyUP3mFfeaAcYzhFTJl&id=61556409655204&sfnsn=scwspwa', label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/yourprofile', label: 'Instagram' },
  { icon: Twitter, href: 'https://www.twitter.com/yourhandle', label: 'Twitter' },
  { icon: Youtube, href: 'https://www.youtube.com/yourchannel', label: 'YouTube' },
]

export function Footer() {
  return (
    <footer className="relative bg-[#0f172a] overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1e3a8a]/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#fbbf24]/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <Link href="#home" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-lg">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="block font-heading font-bold text-lg text-white">
                  Advance Innovator
                </span>
                <span className="block text-sm text-white/60">School System</span>
              </div>
            </Link>
            <p className="text-white/70 leading-relaxed mb-6 max-w-md">
              Where young minds grow with knowledge, discipline, and confidence. 
              Providing quality education and strong moral values since our founding.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full glass-dark flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="font-heading font-semibold text-white mb-6">Quick links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-[#fbbf24] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-heading font-semibold text-white mb-6">Contact</h3>
            <ul className="space-y-3 text-white/70">
              <li>
                <p className="text-sm leading-relaxed">
                  Itehad Colony, Lundkhwar,<br />
                  Mardan, KPK, Pakistan
                </p>
              </li>
              <li>
                <a href="tel:+92 343 7845293" className="hover:text-[#fbbf24] transition-colors">
                  +92 343 7845293
                </a>
              </li>
              <li>
                <a href="mailto:waqassabirkhattak@gmail.com" className="hover:text-[#fbbf24] transition-colors">
                  info@advanceinnovator.edu.pk
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-white/50 text-sm">
            {new Date().getFullYear()} Advance Innovator School System. All rights reserved.
          </p>
          <p className="text-white/50 text-sm flex items-center gap-1">
            Made by Fawadullah Imraj <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for our kids
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
