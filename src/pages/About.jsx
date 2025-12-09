import React from 'react';
import { Leaf, Recycle, Heart, Globe } from 'lucide-react';

const About = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-16">
            <section className="text-center space-y-6">
                <h1 className="text-4xl font-bold text-stone-900">Our Mission for a <span className="text-green-700">Greener Future</span></h1>
                <p className="text-xl text-stone-600 max-w-2xl mx-auto">
                    We believe that small choices can lead to big changes. GreenCart was founded with a simple goal: to make sustainable living accessible to everyone.
                </p>
            </section>

            <section className="relative rounded-3xl overflow-hidden h-96">
                <img
                    src="https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                    alt="Nature"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <p className="text-white text-3xl font-bold text-center px-4">
                        "We do not inherit the earth from our ancestors, we borrow it from our children."
                    </p>
                </div>
            </section>

            <section className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-stone-900">Why GreenCart?</h2>
                    <div className="space-y-4">
                        <div className="flex gap-4">
                            <div className="bg-green-100 p-3 rounded-full h-fit text-green-700">
                                <Leaf size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-stone-900 text-lg">Curated Sustainability</h3>
                                <p className="text-stone-600">Every product is vetted for its environmental impact, from materials to packaging.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-green-100 p-3 rounded-full h-fit text-green-700">
                                <Recycle size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-stone-900 text-lg">Circular Economy</h3>
                                <p className="text-stone-600">We prioritize products that are recycled, upcycled, or biodegradable.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-green-100 p-3 rounded-full h-fit text-green-700">
                                <Heart size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-stone-900 text-lg">Community Driven</h3>
                                <p className="text-stone-600">We support local artisans and ethical manufacturers worldwide.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <img className="rounded-2xl w-full h-48 object-cover" src="https://images.pexels.com/photos/5402636/pexels-photo-5402636.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Sustainable process 1" />
                    <img className="rounded-2xl w-full h-48 object-cover translate-y-8" src="https://images.pexels.com/photos/5999863/pexels-photo-5999863.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Sustainable process 2" />
                </div>
            </section>

            <section className="bg-green-50 rounded-3xl p-12 text-center">
                <Globe size={48} className="mx-auto text-green-700 mb-6" />
                <h2 className="text-3xl font-bold text-stone-900 mb-4">Our Carbon Commitment</h2>
                <p className="text-stone-600 max-w-2xl mx-auto mb-8">
                    We are proud to be a carbon-neutral company. We offset 100% of our carbon emissions from shipping and operations by planting trees in deforested areas.
                </p>
                <button className="px-8 py-3 bg-green-700 text-white font-semibold rounded-full hover:bg-green-800 transition">
                    View Our Impact Report
                </button>
            </section>
        </div>
    );
};

export default About;
