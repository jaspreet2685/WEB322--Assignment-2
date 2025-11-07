const fs = require('fs').promises;

// Variables to store our data
let projectData = [];
let sectorData = [];
let projects = [];

function initialize() {
  return new Promise(async (resolve, reject) => {
    try {
      // Read both JSON files
      const projectDataContent = await fs.readFile('./data/projectData.json', 'utf8');
      const sectorDataContent = await fs.readFile('./data/sectorData.json', 'utf8');
      
      projectData = JSON.parse(projectDataContent);
      sectorData = JSON.parse(sectorDataContent);
      
      // Initialize projects array as empty
      projects = [];
      
      // Loop through each project in projectData
      for (let project of projectData) {
        // Find the matching sector
        let sector = sectorData.find(s => s.id === project.sector_id);
        
        // Create a copy of the project and add the sector property
        let projectWithSector = { ...project };
        if (sector) {
          projectWithSector.sector = sector.sector_name;
        }
        
        // Add to projects array
        projects.push(projectWithSector);
      }
      
      resolve();
    } catch (error) {
      reject("Unable to read files");
    }
  });
}

function getAllProjects() {
  return new Promise((resolve, reject) => {
    if (projects.length > 0) {
      resolve(projects);
    } else {
      reject("No projects available");
    }
  });
}

// function getProjectById(projectId) {
//   return new Promise((resolve, reject) => {
//     let project = projects.find(p => p.id == projectId);
    
//     if (project) {
//       resolve(project);
//     } else {
//       reject("Unable to find requested project");
//     }
//   });
// }

function getProjectById(projectId) {
  return new Promise((resolve, reject) => {
    // Convert projectId to number for comparison
    const id = Number(projectId);
    const project = projects.find(p => p.id === id);
    
    if (project) {
      resolve(project);
    } else {
      reject(`Unable to find requested project with id: ${projectId}`);
    }
  });
}


// function getProjectsBySector(sector) {
//   return new Promise((resolve, reject) => {
//     let filteredProjects = projects.filter(p => 
//       p.sector && p.sector.toLowerCase().includes(sector.toLowerCase())
//     );
    
//     if (filteredProjects.length > 0) {
//       resolve(filteredProjects);
//     } else {
//       reject("Unable to find requested projects");
//     }
//   });
// }


function getProjectsBySector(sector) {
  return new Promise((resolve, reject) => {
    const filtered = projects.filter(p => 
      p.sector.toLowerCase().includes(sector.toLowerCase())
    );
    
    if (filtered.length > 0) {
      resolve(filtered);
    } else {
      reject(`Unable to find projects for sector: ${sector}`);
    }
  });
}

module.exports = { initialize, getAllProjects, getProjectById, getProjectsBySector };