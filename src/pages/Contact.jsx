import React, { useRef } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const form = useRef();

    const sendEmail = async (e) => {
        e.preventDefault();
        const { firstName, lastName, email, subject, message } = form.current;

        // 1. Send to Supabase (Database Record)
        await supabase.from('messages').insert({
            name: `${firstName.value} ${lastName.value}`,
            email: email.value,
            subject: subject.value,
            message: message.value
        });

        // 2. Send Real Email via EmailJS
        try {
            await emailjs.sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                form.current,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );
            alert("Message sent successfully!");
            e.target.reset();
        } catch (error) {
            console.error('EmailJS Error:', error);
            alert("Message saved, but failed to send email. Check console regarding EmailJS keys.");
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16 space-y-4">
                <h1 className="text-4xl font-bold text-stone-900">Get in Touch</h1>
                <p className="text-xl text-stone-600">Have a question? We'd love to hear from you.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div className="space-y-8">
                    <div className="bg-stone-50 p-8 rounded-3xl space-y-6">
                        <h2 className="text-2xl font-bold text-stone-900 mb-6">Contact Information</h2>
                        <div className="flex items-center gap-4 text-stone-600">
                            <div className="p-3 bg-white rounded-full shadow-sm">
                                <Mail className="text-green-700" size={24} />
                            </div>
                            <div>
                                <div className="font-semibold text-stone-900">Email</div>
                                <a href="mailto:aishikpaul249@gmail.com" className="hover:text-green-700 transition">aishikpaul249@gmail.com</a>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 text-stone-600">
                            <div className="p-3 bg-white rounded-full shadow-sm">
                                <Phone className="text-green-700" size={24} />
                            </div>
                            <div>
                                <div className="font-semibold text-stone-900">Phone</div>
                                <div>+1 (555) 123-4567</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 text-stone-600">
                            <div className="p-3 bg-white rounded-full shadow-sm">
                                <MapPin className="text-green-700" size={24} />
                            </div>
                            <div>
                                <div className="font-semibold text-stone-900">Office</div>
                                <div>123 Eco Lane, Green City, Planet Earth</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-green-700 p-8 rounded-3xl text-white">
                        <h2 className="text-2xl font-bold mb-4">Customer Care</h2>
                        <p className="mb-6 opacity-90">
                            Need immediate assistance? Our support team is available Mon-Fri, 9am - 6pm EST.
                        </p>
                        <a href="tel:+15551234567" className="flex items-center justify-center gap-2 w-full py-3 bg-white text-green-800 font-bold rounded-xl hover:bg-green-50 transition">
                            <Phone size={20} /> Call Support Now
                        </a>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
                    <h2 className="text-2xl font-bold text-stone-900 mb-6">Send us a Message</h2>
                    <form ref={form} onSubmit={sendEmail} className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-stone-700">First Name</label>
                                <input name="firstName" type="text" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="John" required />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-stone-700">Last Name</label>
                                <input name="lastName" type="text" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Doe" required />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-stone-700">Email Address</label>
                            <input name="email" type="email" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="john@example.com" required />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-stone-700">Subject</label>
                            <select name="subject" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white">
                                <option>Order Inquiry</option>
                                <option>Product Question</option>
                                <option>Partnership</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-stone-700">Message</label>
                            <textarea name="message" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-green-500 h-32 resize-none" placeholder="How can we help?" required></textarea>
                        </div>
                        <button type="submit" className="w-full py-4 bg-stone-900 text-white font-bold rounded-xl hover:bg-stone-800 transition flex items-center justify-center gap-2">
                            Send Message <Send size={20} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
