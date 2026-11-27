// ---------- Navbar titles
const enNavbarData = {
  title: "Sudesna Chakraborty",
  Home: "Home",
  Research: "Research and Teaching",
  publications: "Publications",
  Jobs: "CV",
  Contact: "Contact",
};

// ---------- Home page data
const enHomePageData = {
  name: "Sudesna Chakraborty",
  jobTitle: "Aoyama Gakuin University",
  home_title: "About me",
  home_content: `
  <div class="about_content">
  <p>
    I am an Assistant Professor in the College of Science and Engineering at Aoyama Gakuin University. I study macroscale brain organization, with a focus on cortico–subcortical connectivity and how it changes with aging and neurodegenerative disease. My work combines multimodal MRI and computational approaches.
  </p>
  <p>
    I received my PhD in Neuroscience from Western University (Canada) in 2023, and I continue as Associated Research Staff at the Robarts Research Institute.
  </p>
  </div>

  <h2 class="title news_title">News</h2>
  <ul class="news_list">
    <li><span class="news_date">Dec 2026</span><span>Upcoming poster at the <a href="https://agu-research-forum.web.app/" target="_blank" rel="noopener noreferrer">AGU Re:Search Forum 2026</a>, "Visualizing brain information to capture changes in cognitive function."</span></li>
    <li><span class="news_date">Jul 2026</span><span>Gave a public lecture at Aoyama Gakuin University, "Visualizing brain information: Toward understanding and predicting changes in cognitive function."</span></li>
    <li><span class="news_date">Jun 2026</span><span>Two students from our lab presented posters at OHBM 2026 in Bordeaux, France, on predicting brain responses during story listening with language models.</span></li>
  </ul>
  `,
};



// ---------- Publications page data
const enPublicationsPageData = {
 type_one_title: "Journal Papers",
 type_one_items: [
 {
 citation: `Chakraborty, S., Haast, R. A. M., Onuska, K. M., Kanel, P., Prado, M. A. M., Prado, V. F., Khan, A. R., & Schmitz, T. W. (2024). Multimodal gradients of basal forebrain connectivity across the neocortex. *Nature Communications, 15*, Article 8990. https://doi.org/10.1038/s41467-024-53148-x`
 },
 {
 citation: `Chakraborty, S., Lee, S. K., Arnold, S. M., Haast, R. A. M., Khan, A. R., & Schmitz, T. W. (2024). Focal acetylcholinergic modulation of the human midcingulo-insular network during attention: Meta-analytic neuroimaging and behavioral evidence. *Journal of Neurochemistry, 168*(4), 397–413. https://doi.org/10.1111/jnc.15990`
 },
 {
 citation: `Hamada, H., Matsuzawa, D., Sutoh, C., Hirano, Y., Chakraborty, S., Ito, H., Tsuji, H., Obata, T., & Shimizu, E. (2018). Comparison of brain activity between motor imagery and mental rotation of the hand tasks: A functional magnetic resonance imaging study. *Brain Imaging and Behavior, 12*(6), 1596–1606. https://doi.org/10.1007/s11682-017-9821-9`
 },
 {
 citation: `Sutoh, C., Matsuzawa, D., Hirano, Y., Yamada, M., Nagaoka, S., Chakraborty, S., Ishii, D., Matsuda, S., Tomizawa, H., Ito, H., Tsuji, H., Obata, T., & Shimizu, E. (2015). Transient contribution of left posterior parietal cortex to cognitive restructuring. *Scientific Reports, 5*, Article 9199. https://doi.org/10.1038/srep09199`
 },
 {
 citation: `Kurayama, T., Tadokoro, Y., Fujimoto, S., Komiya, Z., Yoshida, S., Chakraborty, S., Matsuzawa, D., Shimizu, E., Kondo, K., & Otaka, Y. (2013). A comparison of the movement characteristics between the kneeling gait and the normal gait in healthy adults. *Gait & Posture, 37*(3), 402–407. https://doi.org/10.1016/j.gaitpost.2012.08.009`
 }
 ],

 type_two_title: "Conference Papers",
 type_two_items: [
 {
 citation: `Hosokawa, T., Chakraborty, S., & Morita, T. (2027). RDFS-LLM-Bench: A benchmark for evaluating RDF schema inference in LLMs. In M. Koubarakis et al. (Eds.), *The Semantic Web – ISWC 2026* (Lecture Notes in Computer Science, Vol. 17128, pp. 221–239). Springer. https://doi.org/10.1007/978-3-032-42029-9_12`
 },
 {
 citation: `Shimoma, H., Chakraborty, S., Morita, T., Ohta, A., Asada, M., Egami, S., Ugai, T., & Hamasaki, M. (2026). RAG-enhanced prompt compression with need-oriented knowledge for dialog-based embodied navigation. *Proceedings of the 18th International Conference on Agents and Artificial Intelligence (ICAART)*, 4, 3055–3062. https://doi.org/10.5220/0014352900004052`
 },
 {
 citation: `Hosokawa, T., Chakraborty, S., & Morita, T. (2025). Assessing logical inference capabilities of large language models through RDF Schema entailment rules: A multi-level evaluation. *Joint Proceedings of Industry, Doctoral Consortium, Posters and Demos of the 24th International Semantic Web Conference (ISWC-C 2025)*, 304–308.`
 },
 {
 citation: `Shimoma, H., Chakraborty, S., & Morita, T. (2025). Prompt compression for dialog navigation with need-oriented environmental knowledge base and large language models. *Joint Proceedings of Industry, Doctoral Consortium, Posters and Demos of the 24th International Semantic Web Conference (ISWC-C 2025)*, 264.`
 },
 {
 citation: `Kawashima, S., & Chakraborty, S. (2025). Neural correlates of sentence comprehension using sentence embedding on narrative fMRI data. *Aperture Neuro*. OHBM 2025 Annual Meeting Abstract Book. https://doi.org/10.5281/zenodo.15641972`
 },
 {
 citation: `Chakraborty, S. (2025). Auditory narrative processing: Cortical gradients in story listening. *Aperture Neuro*. OHBM 2025 Annual Meeting Abstract Book. https://doi.org/10.5281/zenodo.15641972`
 },
 {
 citation: `Aoyama, J., Chakraborty, S., Morita, T., Egami, S., Ugai, T., & Fukuda, K. (2025). Household task planning with multi-objects state and relationship using LLMs. *Proceedings of the 17th International Conference on Agents and Artificial Intelligence (ICAART)*, 2. http://dx.doi.org/10.5220/0013188400003890`
 },
 {
 citation: `Anaguchi, F., Chakraborty, S., Morita, T., Egami, S., Ugai, T., & Fukuda, K. (2024). Reasoning and justification system for domestic hazardous behaviors based on knowledge graph of daily activities and retrieval-augmented generation. *Proceedings of the 12th International Symposium on Computing and Networking (CANDAR 2024)*. https://doi.org/10.1109/CANDAR64496.2024.00010`
 },
 {
 citation: `Mitsuji, F., Chakraborty, S., Morita, T., Egami, S., Ugai, T., & Fukuda, K. (2024). Entity linking for Wikidata using large language models and Wikipedia links. *Proceedings of the 12th International Symposium on Computing and Networking Workshops (CANDARW 2024)*. https://doi.org/10.1109/CANDARW64572.2024.00030`
 }
 ],

 type_three_title: "Conference Presentations",
 type_three_items: [
  {
 citation: `Kawashima, S., Morita, T., & Chakraborty, S. (2026, June). Assessing sentence-level modulation for multimodal BOLD prediction during narrative comprehension. *OHBM Annual Meeting*, Bordeaux, France.`
 },
 {
 citation: `Sato, Y., Morita, T., & Chakraborty, S. (2026, June). Language model sensitivity to narrative content and individual patterns in predicting BOLD signal. *OHBM Annual Meeting*, Bordeaux, France.`
 },
 {
 citation: `Kawashima, S., & Chakraborty, S. (2025, June). Neural correlates of sentence comprehension using sentence embedding on narrative fMRI data. *OHBM Annual Meeting*, Brisbane, Australia.`
 },
 {
 citation: `Chakraborty, S. (2025, June). Auditory narrative processing: Cortical gradients in story listening. *OHBM Annual Meeting*, Brisbane, Australia.`
 },
 {citation:`Chakraborty, S. (2024). Development of early biomarkers for abnormal aging to extend healthspan. *Proceedings of IEEE Humanitarian Activities Workshop with AI Technologies (IEEE WCCI)*, Yokohama, Japan.`},
 {
 citation: `Chakraborty, S., Lee, S. K., Arnold, S. M., Haast, R. A. M., Khan, A. R., & Schmitz, T. W. (2024, June). Focal acetylcholinergic modulation of the human midcingulo-insular network during attention. *OHBM Annual Meeting*, Seoul, Korea.`
 },
 {
 citation: `Chakraborty, S., Haast, R. A. M., Khan, A. R., & Schmitz, T. W. (2023, July). Multimodal gradients of the human basal forebrain. *OHBM Annual Meeting*, Montreal, Canada.`
 },
 {
 citation: `Chakraborty, S., Haast, R. A. M., Khan, A. R., & Schmitz, T. W. (2023, March). Multimodal connectivity gradients of the human basal forebrain. *22nd Annual Imaging Network Ontario Symposium*, London, Ontario, Canada.`
 },
 {
 citation: `Chakraborty, S., Haast, R. A. M., Khan, A. R., & Schmitz, T. W. (2022, June). Functional connectivity gradients of the human basal forebrain reveal rostrocaudal organization. *OHBM Annual Meeting*, Hybrid conference.`
 },
 {
 citation: `Chakraborty, S., Haast, R. A. M., Khan, A. R., & Schmitz, T. W. (2022, June). Functional connectivity gradients of the human basal forebrain reveal rostrocaudal organization. *Robarts Research Retreat*, London, Ontario, Canada.`
 },
 {
 citation: `Chakraborty, S., Schmitz, T. W., & Khan, A. R. (2020, June). Parcellation of the human basal forebrain based on diffusion-weighted structural connectivity data. *OHBM Annual Meeting*, Virtual conference.`
 },
 {
 citation: `Saxon, M., Barkema, D., McKenna, H., Loyer, E., Rader, B., Sridhar, J., Chakraborty, S., et al. (2015). Primary Progressive Aphasia (PPA): Research and clinical programs at Northwestern University. *Alzheimer Day*, Chicago, IL, USA.`
 },
 {
 citation: `Donley, B. E., Chakraborty, S., de Chastelaine, M., Kennedy, K. M., & Rugg, M. D. (2015). Relation between cortical thickness and cognitive performance as a function of age and intra-scan motion. *Dallas Aging & Cognition Conference*, Dallas, TX, USA.`
 },
 {
 citation: `Sutoh, C., Matsuzawa, D., Hirano, Y., Yamada, M., Nagaoka, S., Chakraborty, S., et al. (2013, February). Brain activities related to cognitive restructuring using the Socratic method: An fMRI study. *Japanese Society of Anxiety Disorder Academic Conference*, Sapporo, Japan.`
 },
 {
 citation: `Hirano, Y., Obata, T., Matsuzawa, D., Sutoh, C., Chakraborty, S., & Shimizu, E. (2012, June). Evaluation of the anxiety tasks to assess amygdala activities using fMRI. *OHBM Annual Meeting*, Beijing, China.`
 },
 {
 citation: `Sutoh, C., Matsuzawa, D., Hirano, Y., Chakraborty, S., et al. (2012, October). A dynamic fMRI study of restructuring cognitive schema for dirtiness. *Society for Neuroscience Annual Meeting (SfN)*, New Orleans, LA, USA.`
 },
 {
 citation: `Hamada, H., Sutoh, C., Matsuzawa, D., Hirano, Y., Chakraborty, S., Obata, T., & Shimizu, E. (2012, September). Characteristic brain activities during mental rotation and motor imagery: An fMRI study. *Japan Neuroscience Society Annual Meeting*, Nagoya, Japan.`
 },
 {
 citation: `Stutzman, A. M., Chakraborty, S., Durisko, C., & Fiez, J. A. (2009). Effects of concurrent task performance on working memory. *Pittsburgh Science of Learning Center (PSLC) Colloquium*, Pittsburgh, PA, USA.`
 }
 ],

 type_four_title: "PhD Thesis",
type_four_items: [
  {
    citation: `Chakraborty, S. (2023). *Multimodal connectivity of the human basal forebrain* (Doctoral dissertation, Western University). https://uwo.scholaris.ca/items/45b61f47-6657-45e8-a074-7423dacca1e4 `
  }
],

 type_five_title: "",
 type_five_items: [
 ]
};


// ---------- Research page data
const enResearchPageData = {
  title: "Research",
  content: `
  <p class="research_intro">
    The brain is organized along large-scale axes that run from sensory and motor systems to networks for abstract thought. I study how this organization, and the subcortical systems that shape it, change with aging and neurodegenerative disease, and how it supports everyday abilities such as listening to and understanding a story. To do this, I combine multimodal MRI, connectivity gradients, and computational models, including language models.
  </p>

  <section class="research_theme" id="research-theme-1">
    <h2><span class="theme_label">Theme 1</span>Cholinergic connectivity and brain organization in aging</h2>
    <p>
      The cholinergic innervation of the cortex originates almost entirely from neurons in the basal forebrain (BF). This signaling plays a crucial role in attention and other cognitive processes, and its failure is linked to cognitive impairment, including Alzheimer's disease. However, much of our knowledge of these projections comes from animal studies, and it is unclear how BF cholinergic neurons are organized in the human brain.
    </p>
    <p>
      In my PhD work, I combined high-resolution 7T diffusion and resting-state functional MRI with [18F]FEOBV PET, a marker of cholinergic nerve terminals, to map BF connectivity with the neocortex. Similar to mice and monkeys, the BF divides broadly into anteromedial and posterolateral subregions. Using connectivity gradients, I found that moving from anteromedial to posterolateral BF, structural and functional connectivity become progressively divergent, most strongly in the nucleus basalis of Meynert. In the cortex, this divergence was greatest in transmodal areas linked to the ventral attention network, which are also among the most densely innervated by cholinergic projections. A meta-analysis further showed that pharmacologically enhancing acetylcholine produces diverse but functionally integrated activity overlapping this network.
    </p>
    <p>
      Building on these maps, I study how subcortical connectivity and large-scale brain organization change with aging and neurodegenerative disease, with the goal of finding early MRI markers of decline before cognitive symptoms begin.
    </p>
    <figure class="research_figure">
      <img src="./files/images/Ach_gradient_Summary_Fig.svg" alt="Cortical maps summarizing basal forebrain structure-function tethering, cortical VAChT concentration, and fiber length of basal forebrain projections" />
      <figcaption>For details, see Chakraborty et al. (2024), <a href="https://doi.org/10.1038/s41467-024-53148-x" target="_blank" rel="noopener noreferrer"><em>Nature Communications</em></a>.</figcaption>
    </figure>
    <h3>Related publications</h3>
    <ol class="related_pubs">
      <li>Chakraborty, S., et al. (2024). Multimodal gradients of basal forebrain connectivity across the neocortex. <em>Nature Communications, 15</em>, 8990. <a href="https://doi.org/10.1038/s41467-024-53148-x" target="_blank" rel="noopener noreferrer">DOI</a></li>
      <li>Chakraborty, S., et al. (2024). Focal acetylcholinergic modulation of the human midcingulo-insular network during attention: Meta-analytic neuroimaging and behavioral evidence. <em>Journal of Neurochemistry, 168</em>(4), 397–413. <a href="https://doi.org/10.1111/jnc.15990" target="_blank" rel="noopener noreferrer">DOI</a></li>
      <li>Chakraborty, S. (2023). <em>Multimodal connectivity of the human basal forebrain</em> (Doctoral dissertation, Western University). <a href="https://uwo.scholaris.ca/items/45b61f47-6657-45e8-a074-7423dacca1e4" target="_blank" rel="noopener noreferrer">View</a></li>
    </ol>
  </section>

  <section class="research_theme" id="research-theme-2">
    <h2><span class="theme_label">Theme 2</span>Listening, language, and computational models</h2>
    <p>
      Language comprehension is a fundamental human ability that enables communication and interaction with the world. Listening to a story draws on hearing, memory, attention, and language at the same time, and because it is natural and easy to do, story comprehension may offer a simple measure of cognitive ability as we age. Using publicly available naturalistic story-listening fMRI data (the <a href="https://openneuro.org/datasets/ds002345" target="_blank" rel="noopener noreferrer">Narratives</a> dataset), I study how the brain builds meaning from continuous speech, from early auditory cortex to the transmodal cortex, and how large-scale brain organization, captured by connectivity gradients, appears during listening. With students in our lab, I also use an encoding model framework with language model embeddings to predict brain responses to stories, and to separate effects of the story itself from individual differences among listeners.
    </p>
    <h3>Related publications</h3>
    <ol class="related_pubs">
      <li>Kawashima, S., Morita, T., &amp; Chakraborty, S. (2026). Assessing sentence-level modulation for multimodal BOLD prediction during narrative comprehension. <em>OHBM Annual Meeting</em>, Bordeaux, France.</li>
      <li>Sato, Y., Morita, T., &amp; Chakraborty, S. (2026). Language model sensitivity to narrative content and individual patterns in predicting BOLD signal. <em>OHBM Annual Meeting</em>, Bordeaux, France.</li>
      <li>Kawashima, S., &amp; Chakraborty, S. (2025). Neural correlates of sentence comprehension using sentence embedding on narrative fMRI data. <em>Aperture Neuro</em>, OHBM 2025 Annual Meeting Abstract Book. <a href="https://doi.org/10.5281/zenodo.15641972" target="_blank" rel="noopener noreferrer">DOI</a></li>
      <li>Chakraborty, S. (2025). Auditory narrative processing: Cortical gradients in story listening. <em>Aperture Neuro</em>, OHBM 2025 Annual Meeting Abstract Book. <a href="https://doi.org/10.5281/zenodo.15641972" target="_blank" rel="noopener noreferrer">DOI</a></li>
    </ol>
  </section>

  <section class="research_theme" id="research-teaching">
    <h2>Teaching and supervision</h2>
    <p>
      I teach programming courses and supervise undergraduate and master's students in our brain science group (see the <a href="./jobs.html#cv-work-teaching">CV</a>). Students work on projects connected to the research themes above, and they can also propose their own topics on brain function and cognition in consultation with me. Student work has been presented at international conferences such as OHBM (see Theme 2).
    </p>
    <h3>Courses</h3>
    <ul>
      <li><strong>Practical I (Java).</strong> Java fundamentals, including methods, collections, interfaces, and file input/output.</li>
      <li><strong>Practical II (Ruby).</strong> Web application development with Ruby on Rails (MVC, databases, authentication).</li>
      <li><strong>Lab III.</strong> Object-oriented analysis, design, and development of a business support system in Java.</li>
    </ul>
    <h3>Research supervision</h3>
    <ul>
      <li><strong>Undergraduate thesis research I/II (4th year).</strong> Brain science reading seminar, Python exercises leading to neuroimaging analysis, regular progress reports, and a joint research presentation.</li>
      <li><strong>Master's research.</strong> Research projects related to the themes above.</li>
    </ul>
  </section>
  `,
};

// ---------- Jobs page data
const enJobsPageData = {
  title: "Curriculum Vitae",

  education: [
    {
      degree: "PhD in Neuroscience",
      institution: "Schulich School of Medicine and Dentistry, Western University (Canada)",
      duration: "Sep 2017 – Aug 2023",
      thesisTitle: "Multimodal connectivity of the human basal forebrain",
      supervisors: ["Dr. Ali Khan", "Dr. Taylor Schmitz"],
      link: "https://uwo.scholaris.ca/items/45b61f47-6657-45e8-a074-7423dacca1e4",
    },
    {
      degree: "MS in Applied Cognition and Neuroscience",
      institution: "University of Texas at Dallas (USA)",
      duration: "Aug 2012 – Dec 2013",
    },
    {
      degree: "BS in Neuroscience (Minor: Chemistry)",
      institution: "University of Pittsburgh (USA)",
      duration: "Aug 2005 – Apr 2009",
    },
  ],

  recognitions: [
    {
      title: "BMI International Graduate Student Scholarship",
      description: "$15,000 annually for 4 years, University of Western Ontario",
    },
    {
      title: "CAIR Aids for young scientists to present at international conferences",
      description: "Center for Advanced Information technology Research, Aoyama Gakuin University",
    },
  ],

  grants: [
    {
      title: "KAKENHI Grant-in-Aid for Young Scientists",
      description: "Japan Society for the Promotion of Science, ¥4,810,000",
      duration: "2025 – 2028",
      link: "https://kaken.nii.ac.jp/en/grant/KAKENHI-PROJECT-25K18575/",
    },
  ],

  items: [
    // ===== Academic =====
    {
      title: "Assistant Professor",
      company: "Aoyama Gakuin University, College of Science and Engineering",
      category: "Academic",
      startData: "April 2024",
      endDate: null,
      location: " (Japan)",
      abstract: "Neuroimaging research, teaching programming courses, and supervising undergraduate and master's students",
      achievements: [],
    },
    {
      title: "Associated Research Staff (Honorary Position)",
      company: "Robarts Research Institute, Western University",
      category: "Academic",
      startData: "Sep 2023",
      endDate: null,
      location: " (Canada)",
      abstract: "Ongoing collaborative neuroimaging research, including projects on the hippocampus and the visual pathway",
      achievements: [],
    },
    {
      title: "PhD Researcher",
      company: "Western University",
      category: "Academic",
      startData: "May 2019",
      endDate: "Aug 2023",
      location: " (Canada)",
      abstract: "Multimodal connectivity of the human basal forebrain",
      achievements: ["Supervised by Dr. Ali Khan and Dr. Taylor Schmitz"],
    },
    {
      title: "PhD Researcher",
      company: "Western University",
      category: "Academic",
      startData: "Aug 2017",
      endDate: "Apr 2019",
      location: " (Canada)",
      abstract: "Hippocampus plasticity in treatment of MDD with ECT",
      achievements: ["Supervised by Dr. Stefan Kohler and Dr. Ali Khan"],
    },

    // ===== Teaching =====
    {
      title: "Instructor",
      company: "Aoyama Gakuin University, College of Science and Engineering",
      category: "Teaching",
      startData: "Apr 2024",
      endDate: null,
      location: " (Japan)",
      abstract: "Practical I (Java), Practical II (Ruby), and Lab III (business support systems)",
      achievements: [],
    },
    {
      title: "Research Supervisor",
      company: "Aoyama Gakuin University, College of Science and Engineering",
      category: "Teaching",
      startData: "Apr 2024",
      endDate: null,
      location: " (Japan)",
      abstract: "Undergraduate thesis research and master's research supervision",
      achievements: ["First undergraduate thesis course: brain science reading seminar and neuroimaging exercises, from introductory Python to neuroimaging analysis"],
    },
    {
      title: "Teaching Assistant",
      company: "Western University",
      category: "Teaching",
      startData: "Aug 2018",
      endDate: "Dec 2018",
      location: " (Canada)",
      abstract: "Applied Psychology (Psych 2035)",
      achievements: ["Office hours, student support, exam review preparation"],
    },
    {
      title: "Teaching Assistant",
      company: "Western University",
      category: "Teaching",
      startData: "Aug 2017",
      endDate: "Apr 2018",
      location: " (Canada)",
      abstract: "Introduction to Psychology (Psych 1000)",
      achievements: ["Office hours, grading, review sessions"],
    },

    // ===== Non-academic =====
    {
      title: "Senior Consultant",
      company: "NTT DATA Institute of Management Consulting, Inc.",
      category: "Non-academic",
      startData: "Apr 2016",
      endDate: "Jun 2017",
      location: " (Japan)",
      abstract: "Advised on neuroscience-informed product development",
      achievements: [],
    },
    {
      title: "Researcher",
      company: "Araya Brain Imaging Inc.",
      category: "Non-academic",
      startData: "Aug 2015",
      endDate: "Mar 2016",
      location: " (Japan)",
      abstract: "MRI and DTI processing using MATLAB, FSL, FreeSurfer, SPM12",
      achievements: [],
    },

    // ===== Academic (continued) =====
    {
      title: "Research Assistant",
      company: "Northwestern University",
      category: "Academic",
      startData: "Jan 2015",
      endDate: "Jul 2015",
      location: " (USA)",
      abstract: "Structural MRI for PPA and SuperAging (FreeSurfer, SPM8)",
      achievements: [],
    },
    {
      title: "Research Assistant",
      company: "University of Texas at Dallas",
      category: "Academic",
      startData: "Aug 2013",
      endDate: "Dec 2014",
      location: " (USA)",
      abstract: "DTI and structural MRI for aging studies",
      achievements: [],
    },
    {
      title: "Research Assistant",
      company: "Chiba University",
      category: "Academic",
      startData: "Jun 2011",
      endDate: "Jul 2012",
      location: " (Japan)",
      abstract: "fMRI studies on memory, anxiety, and mental rotation",
      achievements: [],
    },
    {
      title: "Research Assistant",
      company: "National Institute of Radiological Science",
      category: "Academic",
      startData: "Dec 2010",
      endDate: "Mar 2011",
      location: " (Japan)",
      abstract: "7T MRI operations for animal models",
      achievements: [],
    },
    {
      title: "Research Assistant",
      company: "University of Pittsburgh",
      category: "Academic",
      startData: "Sep 2008",
      endDate: "May 2010",
      location: " (USA)",
      abstract: "fMRI and behavioral studies on working memory and reading",
      achievements: [],
    },

    // ===== Other =====
    {
      title: "Volunteer Translator",
      company: "IEEE Japan Council Women in Engineering",
      category: "Other",
      startData: "May 2009",
      endDate: "May 2011",
      location: " (Japan)",
      abstract: "Translated English to Japanese for technical and non-technical documents",
      achievements: [],
    },
    {
      title: "Neurology Intern",
      company: "Iwate Medical University",
      category: "Other",
      startData: "May 2008",
      endDate: "Aug 2008",
      location: " (Japan)",
      abstract: "MRI and psychiatric evaluations for Alzheimer’s and Parkinson’s patients",
      achievements: [],
    },
    {
      title: "Library Assistant",
      company: "University of Pittsburgh, East Asian Library",
      category: "Other",
      startData: "Jun 2007",
      endDate: "Apr 2008",
      location: " (USA)",
      abstract: "Catalogued Japanese books and magazines",
      achievements: [],
    },
    // ===== Outreach =====
    {
      title: "Poster Presentation (upcoming)",
      company: `<a href="https://agu-research-forum.web.app/" target="_blank" rel="noopener noreferrer">AGU Re:Search Forum 2026</a>, Aoyama Gakuin University`,
      category: "Outreach",
      date: "Dec 2026",
      location: " (Japan)",
      abstract: "Visualizing brain information to capture changes in cognitive function",
      achievements: [],
    },
    {
      title: "Public Lecture",
      company: "Aoyama Gakuin University",
      category: "Outreach",
      date: "Jul 2026",
      location: " (Japan)",
      abstract: "Visualizing brain information: Toward understanding and predicting changes in cognitive function",
      achievements: [],
    },

  ],
};