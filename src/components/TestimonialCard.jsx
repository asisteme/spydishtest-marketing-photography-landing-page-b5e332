import React from &quot;react&quot;;

const TestimonialCard = ({ quote, name, role, avatar }) => (
  <div className=&quot;bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300&quot;>
    <div className=&quot;flex items-center space-x-4 mb-4&quot;>
      <img src={avatar} alt={name} className=&quot;w-12 h-12 rounded-full object-cover&quot; />
      <div>
        <h4 className=&quot;font-semibold text-brandDark&quot;>{name}</h4>
        <span className=&quot;text-sm text-gray-500&quot;>{role}</span>
      </div>
    </div>
    <p className=&quot;text-gray-700 italic&quot;>&amp;ldquo;{quote}&amp;rdquo;</p>
  </div>
);

export default TestimonialCard;
