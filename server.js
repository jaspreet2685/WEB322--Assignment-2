/********************************************************************************
* WEB322 -- Assignment 02
*
* I declare that this assignment is my own work in accordance with Seneca's
* Academic Integrity Policy:
*
* https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
*
* Name: JASPREET KAUR Student ID: 150081230 Date: November 07, 2025
*
* Published URL: _______________________________________________________________
*
********************************************************************************/

const express = require('express');
const projectData = require('./modules/projects');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Serve static files from the public folder
app.use(express.static('public'));

// Route: Home page
app.get('/', (req, res) => {
  res.render('home');
});

// Route: About page
app.get('/about', (req, res) => {
  res.render('about');
});

// Route: Get all projects or filter by sector
app.get('/solutions/projects', (req, res) => {
  if (req.query.sector) {
    projectData.getProjectsBySector(req.query.sector)
      .then((projects) => {
        if (projects.length > 0) {
          res.render('projects', { projects: projects });
        } else {
          res.status(404).render('404', { 
            message: `No projects found for sector: ${req.query.sector}` 
          });
        }
      })
      .catch((error) => {
        res.status(404).render('404', { message: error });
      });
  } else {
    projectData.getAllProjects()
      .then((projects) => {
        res.render('projects', { projects: projects });
      })
      .catch((error) => {
        res.status(404).render('404', { message: error });
      });
  }
});

// Route: Get project by ID
app.get('/solutions/projects/:id', (req, res) => {
  projectData.getProjectById(req.params.id)
    .then((project) => {
      res.render('project', { project: project });
    })
    .catch((error) => {
      res.status(404).render('404', { message: error });
    });
});

// 404 handler - must be last
app.use((req, res) => {
  res.status(404).render('404', { 
    message: "I'm sorry, we're unable to find what you're looking for" 
  });
});

// Initialize project data and START the server
projectData.initialize()
  .then(() => {
    console.log("Project data initialized successfully");
    
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("Failed to initialize project data:", error);
  });