import React from &quot;react&quot;;

const SectionHeader = ({ title, subtitle }) => (
  <div className=&quot;text-center max-w-2xl mx-auto mb-12&quot;>
    <h2 className=&quot;text-3xl md:text-4xl font-bold text-brandPurple mb-3&quot;>{title}</h2>
    <p className=&quot;text-gray-700 leading-relaxed&quot;>{subtitle}</p>
  </div>
);

export default SectionHeader;
