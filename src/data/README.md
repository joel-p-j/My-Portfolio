# Portfolio Data Management

This folder contains all the dynamic content for your portfolio. You can easily add new items without touching the component code.

## 📁 Files

### `skills.js`
Contains all your technical skills with icons and colors.

**To add a new skill:**
1. Find the icon at [React Icons](https://react-icons.github.io/react-icons/)
2. Import it at the top of the file
3. Add a new object to the array:
```javascript
{ name: "Node.js", icon: FaNodeJs, color: "#339933" }
```

### `experiences.js`
Contains your work experience and training programs.

**To add a new experience:**
```javascript
{
  role: "Your Role",
  company: "Company Name",
  location: "City, Country",
  duration: "Jan 2024 – Present",
  type: "Job Title/Internship/Training",
  description: [
    "Bullet point 1",
    "Bullet point 2"
  ],
  skills: ["Skill1", "Skill2"]
}
```

### `projects.js`
Contains your project portfolio.

**To add a new project:**
```javascript
{
  title: "Project Name",
  tech: ["Tech1", "Tech2"],
  description: "Brief description of the project",
  links: { 
    demo: "https://live-demo-url.com", 
    code: "https://github.com/username/repo" 
  },
  image: "https://unsplash.com/photo-id?w=800&q=80",
  gradient: "from-blue-500 to-purple-900"
}
```

## 🎨 Tips

- **Images**: Use [Unsplash](https://unsplash.com/) for free high-quality images
- **Colors**: Use [Color Hunt](https://colorhunt.co/) for gradient inspiration
- **Icons**: Browse [React Icons](https://react-icons.github.io/react-icons/) for thousands of icons

## 🔄 After Making Changes

The portfolio will automatically update when you save the files. No need to restart the dev server!
