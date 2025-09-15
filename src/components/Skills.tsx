import React from 'react';
import { Code, Database, Palette, Shield, Zap, MessageCircle, Clock, Brain, Lightbulb } from 'lucide-react';

const SkillsShowcase = () => {
  const skillCategories = [
    {
      title: "Languages",
      icon: <Code className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500",
      skills: ["PHP", "JavaScript", "TypeScript"]
    },
    {
      title: "Backend",
      icon: <Database className="w-6 h-6" />,
      color: "from-green-500 to-teal-500",
      skills: ["Laravel", "Breeze", "Sanctum", "Socialite", "Livewire", "Next.js", "Prisma"]
    },
    {
      title: "Databases & ORM",
      icon: <Database className="w-6 h-6" />,
      color: "from-blue-500 to-indigo-500",
      skills: ["MySQL", "PostgreSQL", "Eloquent ORM", "Prisma"]
    },
    {
      title: "Frontend",
      icon: <Palette className="w-6 h-6" />,
      color: "from-pink-500 to-rose-500",
      skills: ["Blade", "Livewire", "React", "Next.js"]
    },
    {
      title: "Library & Frameworks",
      icon: <Shield className="w-6 h-6" />,
      color: "from-orange-500 to-red-500",
      skills: ["React", "NextJS", "Laravel"]
    },
    {
      title: "Styling",
      icon: <Palette className="w-6 h-6" />,
      color: "from-cyan-500 to-blue-500",
      skills: ["Tailwind CSS", "Bootstrap", "SASS"]
    },
    {
      title: "Other Technologies",
      icon: <Zap className="w-6 h-6" />,
      color: "from-yellow-500 to-orange-500",
      skills: ["Git", "OOP", "REST API", "Caching", "Role-Based Access Control", "Mailing","Auth.JS"]
    }
  ];

  const softSkills = [
    { name: "Problem Solving", icon: <Lightbulb className="w-5 h-5" />, color: "text-yellow-400" },
    { name: "Communication", icon: <MessageCircle className="w-5 h-5" />, color: "text-blue-400" },
    { name: "Time Management", icon: <Clock className="w-5 h-5" />, color: "text-green-400" },
    { name: "AI-Powered Development", icon: <Brain className="w-5 h-5" />, color: "text-purple-400" }
  ];

  return (
    <div className="max-w-6xl mx-auto px-8 min-h-screen">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Technical Arsenal
        </h2>
        <p className="text-xl text-white max-w-3xl mx-auto">
          A comprehensive showcase of modern web development skills and technologies
        </p>
      </div>

      {/* Skills Categories */}
      <div className="space-y-6 mb-12">
        {skillCategories.map((category) => (
          <div key={category.title} className="text-center">
            <div className={`flex items-center justify-center gap-3 mb-2 text-2xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
              {category.icon}
              <h3>{category.title}</h3>
            </div>
            
            <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium transition-all duration-300 border border-gray-200/50 backdrop-blur-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Soft Skills Section */}
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold mb-2 bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
          Soft Skills & Methodologies
        </h3>
        
        <div className="flex flex-wrap justify-center gap-6 max-w-2xl mx-auto">
          {softSkills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-1 px-4 py-2 bg-yellow-100 text-White rounded-full text-sm font-medium backdrop-blur-sm"
            >
              <div className={`${skill.color.replace('text-', 'text-gray-')}`}>
                {skill.icon}
              </div>
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>

     

    </div>
  );
};

export default SkillsShowcase;