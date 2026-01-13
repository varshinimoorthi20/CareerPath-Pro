export interface Role {
  id: string;
  title: string;
  category: string;
  skills: string[];
  description: string;
}

export interface RoleCategory {
  id: string;
  name: string;
  icon: string;
  roles: Role[];
}

export const roleCategories: RoleCategory[] = [
  {
    id: 'engineering',
    name: 'category.engineering',
    icon: 'cpu',
    roles: [
      {
        id: 'software-engineer',
        title: 'Software Engineer',
        category: 'engineering',
        skills: ['Programming', 'Data Structures', 'Algorithms', 'System Design', 'Git', 'Testing'],
        description: 'Design, develop, and maintain software applications and systems.',
      },
      {
        id: 'data-scientist',
        title: 'Data Scientist',
        category: 'engineering',
        skills: ['Python', 'Machine Learning', 'Statistics', 'SQL', 'Data Visualization', 'Deep Learning'],
        description: 'Analyze complex data to help organizations make informed decisions.',
      },
      {
        id: 'devops-engineer',
        title: 'DevOps Engineer',
        category: 'engineering',
        skills: ['CI/CD', 'Docker', 'Kubernetes', 'Cloud Platforms', 'Scripting', 'Monitoring'],
        description: 'Bridge development and operations to improve deployment efficiency.',
      },
      {
        id: 'cybersecurity-analyst',
        title: 'Cybersecurity Analyst',
        category: 'engineering',
        skills: ['Network Security', 'Threat Analysis', 'SIEM', 'Penetration Testing', 'Compliance'],
        description: 'Protect organizations from cyber threats and security breaches.',
      },
      {
        id: 'cloud-architect',
        title: 'Cloud Architect',
        category: 'engineering',
        skills: ['AWS/Azure/GCP', 'Infrastructure Design', 'Microservices', 'Cost Optimization', 'Security'],
        description: 'Design and oversee cloud computing strategies and implementations.',
      },
      {
        id: 'mobile-developer',
        title: 'Mobile App Developer',
        category: 'engineering',
        skills: ['iOS/Android', 'React Native', 'Flutter', 'API Integration', 'UI Implementation'],
        description: 'Create applications for mobile devices across platforms.',
      },
    ],
  },
  {
    id: 'business',
    name: 'category.business',
    icon: 'briefcase',
    roles: [
      {
        id: 'business-analyst',
        title: 'Business Analyst',
        category: 'business',
        skills: ['Requirements Gathering', 'Process Mapping', 'Data Analysis', 'Stakeholder Management', 'Documentation'],
        description: 'Analyze business needs and recommend solutions to improve efficiency.',
      },
      {
        id: 'product-manager',
        title: 'Product Manager',
        category: 'business',
        skills: ['Product Strategy', 'User Research', 'Roadmapping', 'Agile', 'Market Analysis', 'Communication'],
        description: 'Guide product development from conception to launch.',
      },
      {
        id: 'hr-executive',
        title: 'HR Executive',
        category: 'business',
        skills: ['Recruitment', 'Employee Relations', 'Performance Management', 'HR Policies', 'Training'],
        description: 'Manage human resources functions and employee development.',
      },
      {
        id: 'operations-manager',
        title: 'Operations Manager',
        category: 'business',
        skills: ['Process Optimization', 'Team Management', 'Budgeting', 'Quality Control', 'Strategic Planning'],
        description: 'Oversee daily operations and improve organizational efficiency.',
      },
      {
        id: 'marketing-manager',
        title: 'Marketing Manager',
        category: 'business',
        skills: ['Digital Marketing', 'Brand Strategy', 'Analytics', 'Content Strategy', 'Campaign Management'],
        description: 'Develop and execute marketing strategies to drive growth.',
      },
      {
        id: 'finance-analyst',
        title: 'Finance Analyst',
        category: 'business',
        skills: ['Financial Modeling', 'Excel', 'Forecasting', 'Reporting', 'Investment Analysis'],
        description: 'Analyze financial data to support business decision-making.',
      },
    ],
  },
  {
    id: 'creative',
    name: 'category.creative',
    icon: 'palette',
    roles: [
      {
        id: 'ui-ux-designer',
        title: 'UI/UX Designer',
        category: 'creative',
        skills: ['Figma', 'User Research', 'Wireframing', 'Prototyping', 'Design Systems', 'Usability Testing'],
        description: 'Create intuitive and visually appealing user experiences.',
      },
      {
        id: 'graphic-designer',
        title: 'Graphic Designer',
        category: 'creative',
        skills: ['Adobe Creative Suite', 'Typography', 'Brand Identity', 'Layout Design', 'Illustration'],
        description: 'Design visual content for various media and platforms.',
      },
      {
        id: 'content-writer',
        title: 'Content Writer',
        category: 'creative',
        skills: ['Copywriting', 'SEO', 'Research', 'Editing', 'Content Strategy', 'Storytelling'],
        description: 'Create engaging written content for various platforms and audiences.',
      },
      {
        id: 'video-editor',
        title: 'Video Editor',
        category: 'creative',
        skills: ['Premiere Pro', 'After Effects', 'Color Grading', 'Motion Graphics', 'Sound Design'],
        description: 'Edit and produce video content for various media.',
      },
      {
        id: 'fashion-designer',
        title: 'Fashion Designer',
        category: 'creative',
        skills: ['Fashion Illustration', 'Pattern Making', 'Textile Knowledge', 'Trend Analysis', 'CAD'],
        description: 'Design clothing and accessories following trends and creativity.',
      },
    ],
  },
  {
    id: 'core',
    name: 'category.core',
    icon: 'flask-conical',
    roles: [
      {
        id: 'mechanical-engineer',
        title: 'Mechanical Engineer',
        category: 'core',
        skills: ['CAD/CAM', 'Thermodynamics', 'Material Science', 'Product Design', 'Manufacturing'],
        description: 'Design and develop mechanical systems and products.',
      },
      {
        id: 'civil-engineer',
        title: 'Civil Engineer',
        category: 'core',
        skills: ['Structural Analysis', 'AutoCAD', 'Project Management', 'Construction', 'Environmental Design'],
        description: 'Plan and design infrastructure and construction projects.',
      },
      {
        id: 'electrical-engineer',
        title: 'Electrical Engineer',
        category: 'core',
        skills: ['Circuit Design', 'Power Systems', 'Control Systems', 'Electronics', 'PLC Programming'],
        description: 'Design and develop electrical systems and equipment.',
      },
      {
        id: 'fashion-technologist',
        title: 'Fashion Technologist',
        category: 'core',
        skills: ['Textile Technology', 'Quality Control', 'Production Planning', 'Sustainability', 'Supply Chain'],
        description: 'Bridge fashion design with manufacturing technology.',
      },
      {
        id: 'research-scientist',
        title: 'Research Scientist',
        category: 'core',
        skills: ['Research Methodology', 'Data Analysis', 'Technical Writing', 'Lab Techniques', 'Critical Thinking'],
        description: 'Conduct research to advance scientific knowledge.',
      },
      {
        id: 'quality-engineer',
        title: 'Quality Engineer',
        category: 'core',
        skills: ['Quality Standards', 'Six Sigma', 'Root Cause Analysis', 'Testing', 'Documentation'],
        description: 'Ensure products meet quality standards and specifications.',
      },
    ],
  },
];

export const getAllRoles = (): Role[] => {
  return roleCategories.flatMap(category => category.roles);
};

export const getRoleById = (id: string): Role | undefined => {
  return getAllRoles().find(role => role.id === id);
};

export const getRolesByCategory = (categoryId: string): Role[] => {
  const category = roleCategories.find(cat => cat.id === categoryId);
  return category?.roles || [];
};
