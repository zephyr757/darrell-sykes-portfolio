// Resume data structure
const resumeData = {
    contact: {
        name: "DARRELL SYKES",
        address: "Chesapeake, VA 23325",
        phone: "(757) 277-6491",
        email: "DarrellESykes@gmail.com"
    },
    summary: "Finance leader with 15+ years' experience driving performance through actionable insights and strategic decision-making. Skilled in FP&A, controllership, and collections, with a proven record of building strong cross-functional partnerships and delivering measurable results.",
    skills: {
        "Financial Management": [
            "Budgeting and Forecasting",
            "Variance and P&L Analysis", 
            "Strategic Financial Planning",
            "Management Reporting",
            "Business Case Evaluation"
        ],
        "Accounting & Compliance": [
            "US GAAP, IFRS",
            "Audit Response",
            "Internal Controls",
            "Month-End & Year-End Closings",
            "General Ledger Reconciliations",
            "Accounts Receivable Management"
        ],
        "Software & Systems": [
            "SAP",
            "Advanced MS Excel",
            "PowerPoint",
            "Tableau",
            "Think-cell",
            "Teams",
            "Google Workspace"
        ],
        "Analytical & Communication": [
            "Data Analysis",
            "Presentation Skills",
            "Executive Level Communication"
        ],
        "Leadership & Collaboration": [
            "Training and Development",
            "Team Leadership", 
            "Cross-functional Collaboration",
            "Project Management",
            "Mentoring",
            "Process Improvement"
        ]
    },
    experience: [
        {
            company: "Schenker Americas, Inc.",
            location: "Chesapeake, VA",
            duration: "2010 - Present",
            positions: [
                {
                    title: "Regional Ocean Product Controller",
                    duration: "2018 – Present",
                    achievements: [
                        "Analyze financial results and trends, providing management with data-driven insights through comprehensive variance analysis and identifying critical risks",
                        "Developed a bottom-up budget of over €569 million for the region",
                        "Managed process to distribute a $317 million budget to 26 US branches", 
                        "Developed Excel solution to streamline the budget process, reducing time to completion by 2 weeks",
                        "Designed daily gross profit reporting, resulting in a 15% reduction in out-of-period adjustments and a 90% reduction in manual adjustments during monthly close",
                        "Generate comprehensive quarterly and multi-year forecasts",
                        "Deliver cost savings and productivity improvement suggestions, tracking implemented plans for adherence and effectiveness",
                        "Advise on ocean-related finance topics in the region, serving as a finance subject matter expert for the ocean product",
                        "Mentor and train junior finance members"
                    ]
                },
                {
                    title: "Collections Manager",
                    duration: "2010 – 2018", 
                    achievements: [
                        "Oversaw a $60 million collection portfolio of the company's top customers",
                        "Supervised and coordinated the activities of up to 12 collections employees, reducing delinquency to 15%",
                        "Participated in Accounts Receivable integration post-acquisition, reducing bad debt by $18 million",
                        "Drove team capabilities through targeted coaching and development initiatives",
                        "Acted as an escalation point for complex collection issues, investigating root causes to resolve disputes",
                        "Analyzed contracts for compliance with company standards and credit policy guidelines",
                        "Collaborated cross-functionally with sales and divisional leadership to manage credit risk and optimize collections",
                        "Participated in customer visits/quarterly business reviews",
                        "Designed and implemented standard customer aging statements, improving understanding of individual customer collection challenges",
                        "Served as subject matter expert in offshoring initiative"
                    ]
                }
            ]
        }
    ],
    education: [
        {
            degree: "Master of Science in Accounting",
            school: "Old Dominion University", 
            date: "May 2023"
        }
    ]
};

// Resume viewer state
let currentStyle = 'fancy';
let showColors = true;

// Initialize resume viewer
document.addEventListener('DOMContentLoaded', function() {
    renderResume();
    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('styleToggle').addEventListener('click', toggleStyle);
    document.getElementById('colorToggle').addEventListener('click', toggleColors);
    document.getElementById('printBtn').addEventListener('click', printResume);
    document.getElementById('downloadBtn').addEventListener('click', downloadPDF);
    
    // Mobile toggle functionality
    const mobileToggle = document.getElementById('mobileToggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMobileView);
    }
}

function toggleStyle() {
    currentStyle = currentStyle === 'fancy' ? 'plain' : 'fancy';
    document.getElementById('styleToggle').textContent = currentStyle === 'fancy' ? 'Plain Style' : 'Fancy Style';
    renderResume();
}

function toggleColors() {
    showColors = !showColors;
    document.getElementById('colorToggle').textContent = showColors ? 'Remove Color' : 'Add Color';
    renderResume();
}

function printResume() {
    const resumeContent = document.getElementById('resumeViewer').innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Darrell Sykes - Resume</title>
                <style>
                    ${getResumeStyles()}
                    @media print {
                        body { font-size: 12px; }
                        .resume-container { box-shadow: none; border: none; }
                    }
                </style>
            </head>
            <body>
                <div class="resume-container ${currentStyle}-style ${showColors ? 'color' : 'no-color'}">
                    ${resumeContent}
                </div>
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

async function downloadPDF() {
    try {
        // Show loading state
        const downloadBtn = document.getElementById('downloadBtn');
        const originalText = downloadBtn.textContent;
        downloadBtn.textContent = 'Generating PDF...';
        downloadBtn.disabled = true;
        
        const element = document.getElementById('resumeViewer');
        
        // Create a clean copy for PDF generation
        const clonedElement = element.cloneNode(true);
        clonedElement.style.transform = 'scale(1)';
        clonedElement.style.width = '8.5in';
        clonedElement.style.backgroundColor = 'white';
        
        // Temporarily add to DOM for rendering
        document.body.appendChild(clonedElement);
        clonedElement.style.position = 'absolute';
        clonedElement.style.left = '-9999px';
        
        // Generate canvas from the element
        const canvas = await html2canvas(clonedElement, {
            scale: 2,
            useCORS: true,
            backgroundColor: 'white',
            width: 816, // 8.5 inches at 96 DPI
            height: 1056, // 11 inches at 96 DPI
            letterRendering: true
        });
        
        // Remove the temporary element
        document.body.removeChild(clonedElement);
        
        // Create PDF
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');
        
        const imgData = canvas.toDataURL('image/png');
        const imgWidth = 210; // A4 width in mm
        const pageHeight = 297; // A4 height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        
        let position = 0;
        
        // Add first page
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        
        // Add additional pages if needed
        while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }
        
        // Download the PDF
        const fileName = `Darrell_Sykes_Resume_${currentStyle}_${showColors ? 'color' : 'bw'}.pdf`;
        pdf.save(fileName);
        
        // Reset button state
        downloadBtn.textContent = originalText;
        downloadBtn.disabled = false;
        
    } catch (error) {
        console.error('Error generating PDF:', error);
        alert('Error generating PDF. Please try again or use the Print option.');
        
        // Reset button state
        const downloadBtn = document.getElementById('downloadBtn');
        downloadBtn.textContent = 'Download PDF';
        downloadBtn.disabled = false;
    }
}

function toggleMobileView() {
    const hiddenSections = document.querySelectorAll('.experience-section, .skills-section, .education-section, .resume-viewer-section');
    const toggleBtn = document.getElementById('mobileToggle');
    
    const isHidden = hiddenSections[0].style.display === 'none' || window.getComputedStyle(hiddenSections[0]).display === 'none';
    
    if (isHidden) {
        // Show all sections
        hiddenSections.forEach(section => {
            section.style.display = 'block';
        });
        toggleBtn.textContent = 'Show Contact Card Only';
        toggleBtn.style.background = 'linear-gradient(135deg, rgba(220, 38, 38, 0.8) 0%, rgba(239, 68, 68, 0.7) 100%)';
    } else {
        // Hide all sections
        hiddenSections.forEach(section => {
            section.style.display = 'none';
        });
        toggleBtn.textContent = 'View Full Profile & Resume';
        toggleBtn.style.background = 'linear-gradient(135deg, rgba(30, 58, 138, 0.8) 0%, rgba(37, 99, 235, 0.7) 100%)';
    }
    
    // Scroll to top for better UX
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderResume() {
    const container = document.getElementById('resumeViewer');
    container.className = `resume-container ${currentStyle}-style ${showColors ? 'color' : 'no-color'}`;
    
    container.innerHTML = `
        <div class="resume-header-content">
            <h1 class="resume-name">${resumeData.contact.name}</h1>
            <div class="resume-contact">
                ${resumeData.contact.address} | ${resumeData.contact.phone} | ${resumeData.contact.email}
            </div>
        </div>
        
        <div class="resume-summary">
            <p>${resumeData.summary}</p>
        </div>
        
        <div class="resume-section">
            <h2 class="section-title">SKILLS</h2>
            <div class="skills-content">
                ${Object.entries(resumeData.skills).map(([category, skills]) => `
                    <div class="skill-group">
                        <strong>${category}:</strong> ${skills.join(', ')}
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="resume-section">
            <h2 class="section-title">EXPERIENCE</h2>
            ${resumeData.experience.map(exp => `
                <div class="experience-entry">
                    <div class="company-header">
                        <strong>${exp.company}</strong> | ${exp.location} | ${exp.duration}
                    </div>
                    ${exp.positions.map(pos => `
                        <div class="position">
                            <div class="position-header">
                                <em>${pos.title}</em> | ${pos.duration}
                            </div>
                            <ul class="achievements-list">
                                ${pos.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>
            `).join('')}
        </div>
        
        <div class="resume-section">
            <h2 class="section-title">EDUCATION</h2>
            ${resumeData.education.map(edu => `
                <div class="education-entry">
                    <strong>${edu.degree}</strong> | ${edu.school} | ${edu.date}
                </div>
            `).join('')}
        </div>
    `;
}

function getResumeStyles() {
    return `
        .resume-container {
            max-width: 8.5in;
            min-height: 11in;
            margin: 0 auto;
            background: white;
            padding: 1in;
            box-shadow: 0 0 20px rgba(0,0,0,0.1);
            border: 1px solid #ddd;
            font-family: 'Times New Roman', serif;
            line-height: 1.4;
            color: #000;
        }
        
        .fancy-style .resume-name {
            font-size: 24px;
            font-weight: bold;
            text-align: center;
            margin-bottom: 5px;
            letter-spacing: 2px;
        }
        
        .plain-style .resume-name {
            font-size: 18px;
            font-weight: bold;
            text-align: left;
            margin-bottom: 5px;
        }
        
        .resume-contact {
            text-align: center;
            font-size: 12px;
            margin-bottom: 20px;
            border-bottom: 1px solid #000;
            padding-bottom: 10px;
        }
        
        .plain-style .resume-contact {
            text-align: left;
            border-bottom: none;
        }
        
        .resume-summary {
            margin-bottom: 20px;
            text-align: justify;
        }
        
        .section-title {
            font-size: 14px;
            font-weight: bold;
            margin: 20px 0 10px 0;
            text-transform: uppercase;
        }
        
        .color .section-title {
            color: #1e40af;
            border-bottom: 2px solid #1e40af;
            padding-bottom: 2px;
        }
        
        .fancy-style .section-title {
            text-align: center;
            letter-spacing: 1px;
        }
        
        .plain-style .section-title {
            text-align: left;
        }
        
        .skills-content {
            margin-bottom: 15px;
        }
        
        .skill-group {
            margin-bottom: 8px;
            text-align: justify;
        }
        
        .experience-entry {
            margin-bottom: 20px;
        }
        
        .company-header {
            font-size: 13px;
            margin-bottom: 5px;
        }
        
        .position {
            margin-bottom: 15px;
        }
        
        .position-header {
            font-size: 12px;
            margin-bottom: 5px;
        }
        
        .achievements-list {
            margin-left: 20px;
            margin-bottom: 10px;
        }
        
        .achievements-list li {
            margin-bottom: 3px;
            font-size: 11px;
            text-align: justify;
        }
        
        .education-entry {
            font-size: 12px;
        }
        
        .fancy-style {
            font-family: 'Georgia', serif;
        }
        
        .plain-style {
            font-family: 'Arial', sans-serif;
        }
        
        .no-color .section-title {
            color: #000;
            border-bottom: 1px solid #000;
        }
    `;
}