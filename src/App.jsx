import React from &quot;react&quot;;
import SectionHeader from &quot;./components/SectionHeader.jsx&quot;;
import TestimonialCard from &quot;./components/TestimonialCard.jsx&quot;;

const App = () => {
  return (
    <main className=&quot;flex flex-col text-brandDark&quot;>
      {/* Header */}
      <header className=&quot;relative bg-cover bg-center h-[70vh] flex flex-col justify-between&quot; style={{ backgroundImage: &quot;url(&#x2F;&#x2F;images.pexels.com&#x2F;photos&#x2F;70497&#x2F;pexels-photo-70497.jpeg?auto=compress&amp;amp;cs=tinysrgb&amp;amp;w=1600)&quot; }}>
        <div className=&quot;bg-black&#x2F;60 absolute inset-0&quot;></div>
        <nav className=&quot;relative z-10 p-6 flex justify-between items-center&quot;>
          <div className=&quot;flex items-center space-x-2&quot;>
            <img src=&quot;https://storage.googleapis.com/tapthetable/assets/1406217/inbox/1000860753445699232/logo_spydish.png&quot; alt=&quot;SpyDishTest logo&quot; className=&quot;w-10 h-10&quot; />
            <h1 className=&quot;text-2xl font-extrabold text-white&quot;>SpyDishTest</h1>
          </div>
          <a href=&quot;https://wa.me/&quot; target=&quot;_blank&quot; rel=&quot;noreferrer&quot; className=&quot;bg-brandPurple hover:bg-brandDark text-white px-5 py-2 rounded-full transition-colors duration-300&quot;>Start Now</a>
        </nav>
        <div className=&quot;relative z-10 text-center text-white px-4 md:px-0&quot;>
          <h2 className=&quot;text-4xl md:text-6xl font-bold leading-tight mb-6&quot;>An Innovative Solution for Restaurants &amp;amp; Diners</h2>
          <p className=&quot;max-w-xl mx-auto text-lg md:text-xl&quot;>Harness AI-powered insights to elevate dining experiences and optimize restaurant management.</p>
        </div>
      </header>

      {/* Diners Section */}
      <section className=&quot;py-16 px-6 fade-in-up&quot; aria-labelledby=&quot;diners-heading&quot;>
        <SectionHeader
          title=&quot;For Diners&quot;
          subtitle=&quot;Explore, discover, and enjoy personalized recommendations directly in WhatsApp.&quot;
        &#x2F;>

        <div className=&quot;grid md:grid-cols-2 gap-10 items-center&quot;>
          <ul className=&quot;space-y-4 text-lg&quot;>
            <li className=&quot;flex items-start space-x-3&quot;>
              <span className=&quot;material-symbols-outlined text-brandPurple&quot;>restaurant<&#x2F;span>
              <span>Explore restaurants based on preferences &amp;amp; location.<&#x2F;span>
            <&#x2F;li>
            <li className=&quot;flex items-start space-x-3&quot;>
              <span className=&quot;material-symbols-outlined text-brandPurple&quot;>menu_book<&#x2F;span>
              <span>Discover featured dishes and menus nearby.<&#x2F;span>
            <&#x2F;li>
            <li className=&quot;flex items-start space-x-3&quot;>
              <span className=&quot;material-symbols-outlined text-brandPurple&quot;>star_rate<&#x2F;span>
              <span>Access reviews, rankings &amp;amp; popularity analyses.<&#x2F;span>
            <&#x2F;li>
          <&#x2F;ul>

          <img
            src=&quot;//images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&amp;amp;cs=tinysrgb&amp;amp;w=1200&quot;
            alt=&quot;Chat interaction example&quot;
            className=&quot;rounded-lg shadow-lg&quot;
          &#x2F;>
        <&#x2F;div>
      <&#x2F;section>

      {/* Restaurants Section */}
      <section className=&quot;py-16 px-6 bg-white fade-in-up&quot; aria-labelledby=&quot;restaurants-heading&quot;>
        <SectionHeader
          title=&quot;For Restaurants&quot;
          subtitle=&quot;Powerful data analysis tools, marketing automation &amp;amp; insights at your fingertips.&quot;
        &#x2F;>

        <div className=&quot;grid lg:grid-cols-3 gap-8&quot;>
          <div className=&quot;p-6 border rounded-lg hover:shadow-lg transition-shadow duration-300&quot;>
            <h3 className=&quot;font-semibold text-xl mb-2&quot;>Competitor Pricing Intelligence<&#x2F;h3>
            <p>Compare menu prices with local competitors in real-time.<&#x2F;p>
          <&#x2F;div>
          <div className=&quot;p-6 border rounded-lg hover:shadow-lg transition-shadow duration-300&quot;>
            <h3 className=&quot;font-semibold text-xl mb-2&quot;>Dish Ranking &amp;amp; Sentiment Analysis<&#x2F;h3>
            <p>Understand performance through advanced sentiment metrics.<&#x2F;p>
          <&#x2F;div>
          <div className=&quot;p-6 border rounded-lg hover:shadow-lg transition-shadow duration-300&quot;>
            <h3 className=&quot;font-semibold text-xl mb-2&quot;>Diner Interest Heatmaps<&#x2F;h3>
            <p>Visualize peak demand by time and location.<&#x2F;p>
          <&#x2F;div>
        <&#x2F;div>

        <div className=&quot;text-center mt-10&quot;>
          <button className=&quot;bg-brandPurple hover:bg-brandDark text-white px-8 py-3 rounded-full text-lg transition-colors duration-300&quot;>Subscribe to Pro Plan<&#x2F;button>
        <&#x2F;div>
      <&#x2F;section>

      {/* Testimonials Section */}
      <section className=&quot;py-16 px-6 bg-brandBg fade-in-up&quot; aria-labelledby=&quot;testimonials-heading&quot;>
        <SectionHeader
          title=&quot;Success Stories&quot;
          subtitle=&quot;Real feedback from diners and restaurant owners.&quot;
        &#x2F;>

        <div className=&quot;grid md:grid-cols-3 gap-8&quot;>
          <TestimonialCard
            quote=&quot;SpyDishTest helped us adjust prices quickly and boost our profits by 15&amp;percnt;.&quot;
            name=&quot;Elena Garcia&quot;
            role=&quot;Restaurant Owner&quot;
            avatar=&quot;//images.pexels.com/photos/4467683/pexels-photo-4467683.jpeg?auto=compress&amp;amp;cs=tinysrgb&amp;amp;w=400&quot;
          &#x2F;>
          <TestimonialCard
            quote=&quot;I discovered amazing new places that match my tastes perfectly.&quot;
            name=&quot;Marco Rossi&quot;
            role=&quot;Food Enthusiast&quot;
            avatar=&quot;//images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&amp;amp;cs=tinysrgb&amp;amp;w=400&quot;
          &#x2F;>
          <TestimonialCard
            quote=&quot;The weekly reports give us clear direction on marketing focus areas.&quot;
            name=&quot;Sophia Lee&quot;
            role=&quot;Marketing Manager&quot;
            avatar=&quot;//images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&amp;amp;cs=tinysrgb&amp;amp;w=400&quot;
          &#x2F;>
        <&#x2F;div>
      <&#x2F;section>

      {/* Contact Section */}
      <section className=&quot;py-16 px-6 fade-in-up&quot; aria-labelledby=&quot;contact-heading&quot;>
        <SectionHeader
          title=&quot;Get in Touch&quot;
          subtitle=&quot;We&apos;re happy to answer questions and explore collaboration opportunities.&quot;
        &#x2F;>

        <form
          className=&quot;max-w-xl mx-auto grid gap-6&quot;
          method=&quot;POST&quot;
          action=&quot;mailto:dasdas@gmail.com&quot;
          encType=&quot;text/plain&quot;
        >
          <label className=&quot;flex flex-col&quot;>
            <span className=&quot;mb-2 font-medium&quot;>Your Name<&#x2F;span>
            <input
              type=&quot;text&quot;
              name=&quot;name&quot;
              required
              className=&quot;border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-brandPurple&quot;
            &#x2F;>
          <&#x2F;label>

          <label className=&quot;flex flex-col&quot;>
            <span className=&quot;mb-2 font-medium&quot;>Email Address<&#x2F;span>
            <input
              type=&quot;email&quot;
              name=&quot;email&quot;
              required
              className=&quot;border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-brandPurple&quot;
            &#x2F;>
          <&#x2F;label>

          <label className=&quot;flex flex-col&quot;>
            <span className=&quot;mb-2 font-medium&quot;>Message<&#x2F;span>
            <textarea
              name=&quot;message&quot;
              rows=&quot;5&quot;
              required
              className=&quot;border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-brandPurple&quot;
            ><&#x2F;textarea>
          <&#x2F;label>

          <button
            type=&quot;submit&quot;
            className=&quot;bg-brandPurple hover:bg-brandDark text-white px-8 py-3 rounded-full transition-colors duration-300&quot;
          >
            Send Message
          <&#x2F;button>
        <&#x2F;form>
      <&#x2F;section>

      {/* Footer */}
      <footer className=&quot;bg-brandDark text-white py-8&quot;>
        <div className=&quot;max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0&quot;>
          <p>© {new Date().getFullYear()} SpyDishTest. All rights reserved.<&#x2F;p>
          <div className=&quot;flex space-x-4&quot;>
            <a href=&quot;https://facebook.com&quot; aria-label=&quot;Facebook&quot; target=&quot;_blank&quot; rel=&quot;noreferrer&quot; className=&quot;hover:text-brandPurple&quot;>Facebook<&#x2F;a>
            <a href=&quot;https://twitter.com&quot; aria-label=&quot;Twitter&quot; target=&quot;_blank&quot; rel=&quot;noreferrer&quot; className=&quot;hover:text-brandPurple&quot;>Twitter<&#x2F;a>
            <a href=&quot;https://instagram.com&quot; aria-label=&quot;Instagram&quot; target=&quot;_blank&quot; rel=&quot;noreferrer&quot; className=&quot;hover:text-brandPurple&quot;>Instagram<&#x2F;a>
          <&#x2F;div>
        <&#x2F;div>
      <&#x2F;footer>
    <&#x2F;main>
  );
};

export default App;
