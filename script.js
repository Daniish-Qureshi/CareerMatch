// Use module pattern to scope app
const App = (() => {
    // ---- Config / weights ----
    const WEIGHTS = {
        skills: 0.35,
        interests: 0.25,
        education: 0.15,
        workStyle: 0.15,
        environment: 0.10,
    };

    const DB_CHUNK_RENDER = 10; // lazy render chunk size

    // ---- Career DB (50 entries) ----
    const CAREERS = (() => {
        const list = [];
        const make = (id, title, skills, interests, education, workStyle, environment, salary, growth, workLife) => ({
            id, title, description: `${title} is a role often requiring ${education} and skills like ${skills.slice(0,3).join(', ')}.`,
            skills, interests, education, workStyle: Array.isArray(workStyle) ? workStyle : [workStyle], environment: Array.isArray(environment) ? environment : [environment], salaryRange: salary, growthRate: growth, workLifeBalance: workLife,
            links: [`https://www.bls.gov/search?q=${encodeURIComponent(title)}`, `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g,'_'))}`]
        });

        list.push(make('c1','Software Engineer',['programming','data-structures','algorithms','devops'],['technology','gaming','science'],'bachelors',['team','independent'],['office','remote'],'60k-150k','High','Moderate'));
        list.push(make('c2','Data Scientist',['programming','data-analysis','statistics','machine-learning'],['technology','science','finance'],'masters',['independent','team'],['office','remote'],'70k-170k','High','Challenging'));
        list.push(make('c3','UX Designer',['design','user-research','prototyping','visual-design'],['technology','arts','media'],'bachelors',['team'],['office','remote'],'50k-120k','Growing','Good'));
        list.push(make('c4','Product Manager',['management','communication','strategy','analytics'],['business','technology'],'bachelors',['lead','team'],['office','hybrid'],'80k-160k','Growing','Moderate'));
        list.push(make('c5','Digital Marketer',['marketing','content-creation','analytics','seo'],['business','media'],'bachelors',['independent','team'],['remote','office'],'45k-110k','Growing','Good'));
        list.push(make('c6','Graphic Designer',['design','illustration','typography','branding'],['arts','media'],'associate',['independent','team'],['remote','office'],'35k-90k','Stable','Good'));
        list.push(make('c7','Nurse',['healthcare','patient-care','empathy','clinical-skills'],['healthcare','science'],'associate',['team'],['field','on-site'],'50k-100k','Stable','Challenging'));
        list.push(make('c8','Physician',['clinical-skills','research','diagnostics','communication'],['healthcare','science'],'phd',['team'],['field','on-site'],'180k-400k','Stable','Challenging'));
        list.push(make('c9','Teacher',['teaching','communication','curriculum','empathy'],['education','social-impact'],'bachelors',['team'],['on-site','field'],'30k-70k','Stable','Moderate'));
        list.push(make('c10','Lawyer',['research','writing','analytical','negotiation'],['law','government'],'phd',['lead','team'],['office','court'],'60k-200k','Stable','Challenging'));
        list.push(make('c11','Accountant',['finance','analytics','excel','tax'],['finance','business'],'bachelors',['independent'],['office','remote'],'45k-120k','Stable','Moderate'));
        list.push(make('c12','Civil Engineer',['math','design','project-management','materials'],['manufacturing','science'],'bachelors',['team'],['field','office'],'60k-140k','Growing','Challenging'));
        list.push(make('c13','Mechanical Engineer',['mechanics','electronics','design','cad'],['manufacturing','science'],'bachelors',['team'],['field','office'],'60k-140k','Growing','Challenging'));
        list.push(make('c14','Electrical Engineer',['electronics','circuit-design','programming','testing'],['manufacturing','technology'],'bachelors',['team'],['field','office'],'65k-150k','Growing','Challenging'));
        list.push(make('c15','Cloud Architect',['cloud','devops','security','programming'],['technology','business'],'bachelors',['lead','team'],['remote','office'],'100k-200k','High','Moderate'));
        list.push(make('c16','Cybersecurity Analyst',['security','networking','forensics','programming'],['technology','government'],'bachelors',['independent','team'],['remote','office'],'70k-150k','Growing','Challenging'));
        list.push(make('c17','AI Researcher',['ai','research','math','programming'],['technology','science'],'phd',['independent','team'],['lab','office'],'90k-220k','High','Challenging'));
        list.push(make('c18','Biotech Researcher',['biology','research','lab-tech','data-analysis'],['science','healthcare'],'phd',['team'],['lab'],'70k-160k','Growing','Challenging'));
        list.push(make('c19','Pharmacist',['chemistry','patient-care','regulation','attention-to-detail'],['healthcare','science'],'phd',['team'],['field','on-site'],'90k-140k','Stable','Moderate'));
        list.push(make('c20','Clinical Psychologist',['therapy','research','communication','assessment'],['healthcare','social-impact'],'phd',['independent','team'],['office','field'],'60k-130k','Stable','Challenging'));
        list.push(make('c21','Sales Executive',['sales','communication','negotiation','crm'],['business','finance'],'bachelors',['team','independent'],['remote','field'],'40k-180k','Growing','Variable'));
        list.push(make('c22','HR Specialist',['communication','people-management','recruiting','empathy'],['business','social-impact'],'bachelors',['team'],['office','remote'],'40k-95k','Stable','Good'));
        list.push(make('c23','Operations Manager',['management','logistics','analytics','strategy'],['business','manufacturing'],'bachelors',['lead'],['office','field'],'60k-140k','Growing','Challenging'));
        list.push(make('c24','Supply Chain Analyst',['analytics','logistics','excel','forecasting'],['business','manufacturing'],'bachelors',['independent'],['office'],'50k-110k','Growing','Moderate'));
        list.push(make('c25','UX Researcher',['user-research','statistics','empathy','writing'],['technology','arts'],'masters',['team'],['office','remote'],'60k-130k','Growing','Good'));
        list.push(make('c26','Mobile Developer',['programming','mobile','ui','testing'],['technology','gaming'],'bachelors',['team','independent'],['remote','office'],'60k-150k','Growing','Moderate'));
        list.push(make('c27','Game Developer',['programming','game-design','art','math'],['gaming','technology','arts'],'bachelors',['team'],['office','remote'],'40k-140k','Growing','Challenging'));
        list.push(make('c28','Animator',['animation','design','storytelling','3d-modelling'],['arts','media'],'associate',['independent','team'],['remote','studio'],'35k-100k','Stable','Good'));
        list.push(make('c29','Content Strategist',['writing','seo','analytics','marketing'],['media','business'],'bachelors',['independent'],['remote','office'],'45k-110k','Growing','Good'));
        list.push(make('c30','Journalist',['writing','research','storytelling','editing'],['media','social-impact'],'bachelors',['independent'],['field','office'],'30k-90k','Challenging','Variable'));
        list.push(make('c31','Environmental Scientist',['research','data-analysis','fieldwork','communication'],['environment','science'],'masters',['team'],['field','lab'],'50k-120k','Growing','Moderate'));
        list.push(make('c32','Urban Planner',['design','research','policy','project-management'],['government','social-impact'],'masters',['team'],['office','field'],'50k-120k','Growing','Moderate'));
        list.push(make('c33','Architect',['design','project-management','3d-modelling','presentation'],['arts','manufacturing'],'bachelors',['team'],['office','field'],'60k-150k','Growing','Challenging'));
        list.push(make('c34','Chef',['cooking','creativity','management','sourcing'],['arts','hospitality'],'none',['team','independent'],['on-site','field'],'25k-80k','Stable','Challenging'));
        list.push(make('c35','Hospitality Manager',['customer-service','management','operations','sales'],['business','travel'],'bachelors',['team','lead'],['on-site','field'],'30k-110k','Stable','Variable'));
        list.push(make('c36','Construction Manager',['project-management','safety','planning','leadership'],['manufacturing','field'],'bachelors',['lead'],['field'],'50k-140k','Growing','Challenging'));
        list.push(make('c37','Electrician',['electronics','troubleshooting','safety','hands-on'],['manufacturing','field'],'none',['independent'],['field'],'30k-90k','Stable','Challenging'));
        list.push(make('c38','Pilot',['navigation','communication','technical','decision-making'],['travel','technology'],'bachelors',['team'],['field'],'60k-200k','Stable','Challenging'));
        list.push(make('c39','Social Worker',['empathy','counseling','case-management','communication'],['social-impact','education'],'bachelors',['independent','team'],['field'],'30k-70k','Stable','Challenging'));
        list.push(make('c40','Research Scientist',['research','lab-tech','statistics','writing'],['science','technology'],'phd',['team'],['lab'],'60k-160k','Growing','Challenging'));
        list.push(make('c41','AI Product Manager',['product','ai','strategy','data-analysis'],['technology','business'],'bachelors',['lead'],['office','remote'],'100k-210k','High','Moderate'));
        list.push(make('c42','Blockchain Developer',['programming','cryptography','distributed-systems','security'],['technology','finance'],'bachelors',['team','independent'],['remote','office'],'80k-200k','Growing','Challenging'));
        list.push(make('c43','Animator & VFX Artist',['animation','3d-modelling','compositing','creativity'],['arts','media'],'associate',['independent','team'],['studio','remote'],'35k-120k','Stable','Variable'));
        list.push(make('c44','Biomedical Engineer',['bioengineering','design','research','electronics'],['healthcare','science'],'masters',['team'],['lab','office'],'65k-150k','Growing','Challenging'));
        list.push(make('c45','Translation Specialist',['language','writing','communication','localization'],['media','education'],'bachelors',['independent'],['remote','office'],'30k-90k','Stable','Good'));
        list.push(make('c46','SEO Specialist',['seo','analytics','content','marketing'],['media','business'],'bachelors',['independent'],['remote'],'35k-100k','Growing','Good'));
        list.push(make('c47','Customer Success Manager',['customer-service','communication','product-knowledge','analytics'],['business','technology'],'bachelors',['team'],['remote','office'],'45k-120k','Growing','Good'));
        list.push(make('c48','Logistics Coordinator',['planning','analytics','communication','operations'],['manufacturing','business'],'associate',['team'],['office','field'],'35k-85k','Stable','Moderate'));
        list.push(make('c49','Policy Analyst',['research','writing','data-analysis','communication'],['government','social-impact'],'masters',['independent','team'],['office'],'50k-120k','Stable','Moderate'));
        list.push(make('c50','Entrepreneur',['strategy','sales','product','resilience'],['business','technology','social-impact'],'none',['lead','independent'],['varied'],'Varies','Variable'));

        return list;
    })();

    // ---- DOM refs ----
    const refs = {
        form: document.getElementById('career-form'),
        steps: () => Array.from(document.querySelectorAll('.form-step')),
        progressBar: document.getElementById('progress-bar'),
        progressText: document.getElementById('progress-text'),
        skillsGrid: document.getElementById('skills-grid'),
        interestsGrid: document.getElementById('interests-grid'),
        resultsSection: document.getElementById('results'),
        careersList: document.getElementById('careers-list'),
        summary: document.getElementById('summary'),
        tips: document.getElementById('tips'),
        exportTop: document.getElementById('export-pdf'),
        exportBottom: document.getElementById('export-pdf-bottom'),
        resetBtn: document.getElementById('reset-btn'),
        backToForm: document.getElementById('back-to-form'),
        emailCapture: document.getElementById('email-capture'),
        sendEmail: document.getElementById('send-email')
    };

    // local state
    const state = {
        step: 1,
        totalSteps: 5,
        profile: {
            name: '', age: null, email: '', education: 'bachelors', salary: null,
            skills: [], interests: [], workStyle: 'team', environment: 'office'
        },
        results: [],
        renderedCount: 0
    };

    // ---- Utilities ----
    const saveToLocal = () => localStorage.setItem('careermatch_last', JSON.stringify({profile: state.profile, date: Date.now()}));
    const loadFromLocal = () => {
        try{ const data = JSON.parse(localStorage.getItem('careermatch_last')); if(data && data.profile) Object.assign(state.profile, data.profile); }catch(e){/* ignore */}
    };

    // Simple fade-in helper
    const fadeIn = (el, delay=0) => { setTimeout(()=> el.classList.add('visible'), delay); };

    // Score one career against profile
    const scoreCareer = (career, profile) => {
        const eduOrder = ['none','highschool','associate','bachelors','masters','phd'];
        const eduScore = Math.max(0, 1 - Math.abs(eduOrder.indexOf(career.education) - eduOrder.indexOf(profile.education)) / (eduOrder.length-1));

        const matchedSkills = career.skills.filter(s => profile.skills.includes(s));
        const skillsScore = career.skills.length ? matchedSkills.length / career.skills.length : 0;

        const matchedInterests = career.interests ? career.interests.filter(i => profile.interests.includes(i)) : [];
        const interestsScore = career.interests && career.interests.length ? matchedInterests.length / career.interests.length : 0;

        const workStyleScore = career.workStyle ? (career.workStyle.includes(profile.workStyle) ? 1 : 0.5) : 0.5;
        const envScore = career.environment ? (career.environment.includes(profile.environment) ? 1 : 0.5) : 0.5;

        const total = WEIGHTS.skills * skillsScore + WEIGHTS.interests * interestsScore + WEIGHTS.education * eduScore + WEIGHTS.workStyle * workStyleScore + WEIGHTS.environment * envScore;

        return {
            career, score: Math.round(total * 100), matchedSkills, matchedInterests,
            breakdown: {skillsScore, interestsScore, eduScore, workStyleScore, envScore}
        };
    };

    // Render helpers
    const colorForScore = (n) => n >= 80 ? 'green' : n >= 50 ? 'yellow' : 'red';

    const renderCard = (res) => {
        const c = res.career;
        const el = document.createElement('article');
        el.className = 'career-card';
        el.setAttribute('data-id', c.id);

        el.innerHTML = `
            <div class="badge match ${colorForScore(res.score)}">${res.score}%</div>
            <div class="title">${c.title}</div>
            <div class="meta">${c.education} • ${c.salaryRange} • ${c.growthRate} growth</div>
            <div class="desc">${c.description}</div>
            <div class="match-stats">Matched skills: ${res.matchedSkills.length}/${c.skills.length} • Matched interests: ${res.matchedInterests.length}/${(c.interests||[]).length}</div>
            <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">${(res.matchedSkills||[]).slice(0,5).map(s=>`<span class="badge" style="background:rgba(255,255,255,0.04);color:var(--text);font-weight:600">${s}</span>`).join('')} </div>
        `;

        setTimeout(()=> el.classList.add('visible'), 40);
        return el;
    };

    // Lazy render careers
    const lazyRender = (results) => {
        const start = state.renderedCount || 0;
        const end = Math.min(results.length, start + DB_CHUNK_RENDER);
        for(let i=start;i<end;i++){
            refs.careersList.appendChild(renderCard(results[i]));
        }
        state.renderedCount = end;
    };

    const renderResults = (scoredResults) => {
        refs.careersList.innerHTML = '';
        state.renderedCount = 0;
        lazyRender(scoredResults);
        if(scoredResults.length > state.renderedCount){
            const onScroll = () => {
                const bottom = refs.careersList.getBoundingClientRect().bottom;
                if(bottom - window.innerHeight < 300){
                    lazyRender(scoredResults);
                    if(state.renderedCount >= scoredResults.length) window.removeEventListener('scroll', onScroll);
                }
            };
            window.removeEventListener('scroll', onScroll);
            window.addEventListener('scroll', onScroll);
        }
    };

    const generateTips = (profile, topResults) => {
        const tipLines = [];
        const top = topResults[0];
        if(top){
            const needed = top.career.skills.filter(s=>!profile.skills.includes(s)).slice(0,5);
            if(needed.length){
                tipLines.push(`<strong>Skill tips:</strong> To better fit ${top.career.title}, consider learning: ${needed.join(', ')}. Try online courses, projects, or mentorship.`);
            }
        }
        if(profile.interests.length < 2) tipLines.push('<strong>Interest tip:</strong> Explore more areas — try short projects or online communities.');
        if(['none','highschool','associate'].includes(profile.education)) tipLines.push('<strong>Education tip:</strong> Consider targeted bootcamps, certificates or degrees for career switches.');
        if(!tipLines.length) tipLines.push('Great match! Keep building practical experience and portfolio projects.');
        refs.tips.innerHTML = tipLines.map(t=>`<div style="padding:10px 12px;border-radius:8px;background:rgba(255,255,255,0.02);margin-bottom:8px">${t}</div>`).join('');
    };

    // ---- Form wiring ----
    const updateProgress = () => {
        const pct = Math.round((state.step-1)/(state.totalSteps-1) * 100);
        refs.progressBar.style.width = `${pct}%`;
        refs.progressText.textContent = `Step ${state.step} of ${state.totalSteps}`;
    };

    const gotoStep = (n) => {
        state.step = Math.max(1, Math.min(state.totalSteps, n));
        refs.steps().forEach(s => s.classList.remove('active'));
        const el = document.querySelector(`.form-step[data-step='${state.step}']`);
        if(el) el.classList.add('active');
        updateProgress();
        el && el.scrollIntoView({behavior:'smooth', block:'center'});
    };

    const collectProfileFromForm = () => {
        const f = state.profile;
        f.name = document.getElementById('name').value.trim();
        f.age = Number(document.getElementById('age').value) || f.age;
        f.email = document.getElementById('email').value.trim();
        f.education = document.getElementById('education').value;
        f.salary = document.getElementById('salary').value;
        f.workStyle = document.getElementById('work-style').value;
        f.environment = document.getElementById('environment').value;
        f.skills = Array.from(document.querySelectorAll('#skills-grid input[type=checkbox]:checked')).map(i=>i.value);
        f.interests = Array.from(document.querySelectorAll('#interests-grid input[type=checkbox]:checked')).map(i=>i.value);
        saveToLocal();
        return f;
    };

    const computeAndShow = (profile) => {
        const scored = CAREERS.map(c => scoreCareer(c, profile));
        scored.sort((a,b)=>b.score - a.score);
        state.results = scored;
        refs.summary.innerHTML = `<div><strong>${profile.name || 'Guest'}</strong> • ${profile.education} • ${profile.skills.length} skills • ${profile.interests.length} interests</div>`;
        const topN = Math.min(10, scored.length);
        renderResults(scored.slice(0, Math.max(10, topN)));
        generateTips(profile, scored);
        refs.resultsSection.classList.remove('hidden');
        refs.resultsSection.scrollIntoView({behavior:'smooth', block:'start'});
    };

    // ---- UI population for skills/interests ----
    const SKILL_SET = ['programming','data-analysis','design','writing','marketing','sales','teaching','management','research','finance','ux','devops','ai','cybersecurity','biology','healthcare','law','customer-service','project-management','cloud','mobile','game-dev','robotics','electronics','animation','journalism'];
    const INTEREST_SET = ['technology','business','healthcare','education','arts','science','finance','sports','environment','social-impact','media','gaming','manufacturing','law','government'];

    const createCheckboxCard = (value, label) => {
        const id = `cb-${value}`;
        const wrap = document.createElement('label');
        wrap.className = 'checkbox';
        wrap.setAttribute('for', id);
        wrap.innerHTML = `<input type="checkbox" id="${id}" value="${value}"><div class="meta"><div class="title">${label}</div><div class="muted">${label}</div></div>`;
        const input = wrap.querySelector('input');
        input.addEventListener('change', () => { wrap.classList.toggle('checked', input.checked); saveToLocal(); });
        return wrap;
    };

    const populateOptions = () => {
        refs.skillsGrid.innerHTML = '';
        SKILL_SET.forEach(s => refs.skillsGrid.appendChild(createCheckboxCard(s, s.replace(/-/g,' '))));
        refs.interestsGrid.innerHTML = '';
        INTEREST_SET.forEach(i => refs.interestsGrid.appendChild(createCheckboxCard(i, i.replace(/-/g,' '))));
    };

    const restoreFormFromState = () => {
        document.getElementById('name').value = state.profile.name || '';
        document.getElementById('age').value = state.profile.age || '';
        document.getElementById('email').value = state.profile.email || '';
        document.getElementById('education').value = state.profile.education || 'bachelors';
        document.getElementById('salary').value = state.profile.salary || '';
        document.getElementById('work-style').value = state.profile.workStyle || 'team';
        document.getElementById('environment').value = state.profile.environment || 'office';
        state.profile.skills.forEach(s => { const cb = document.querySelector(`#skills-grid input[value='${s}']`); if(cb) { cb.checked = true; cb.closest('.checkbox').classList.add('checked'); } });
        state.profile.interests.forEach(i => { const cb = document.querySelector(`#interests-grid input[value='${i}']`); if(cb) { cb.checked = true; cb.closest('.checkbox').classList.add('checked'); } });
    };

    // ---- PDF export (simple) ----
    const exportPDF = async () => {
        const prev = document.body.innerHTML;
        try{
            const resultsHtml = refs.resultsSection.innerHTML;
            document.body.innerHTML = `<div style="padding:20px;color:#000;background:#fff">${resultsHtml}</div>`;
            window.print();
        }catch(e){console.error(e)}finally{
            window.location.reload();
        }
    };

    // ---- Event handlers ----
    const attachEvents = () => {
        document.querySelectorAll('[data-action]').forEach(btn => btn.addEventListener('click', (e)=>{
            const a = btn.getAttribute('data-action');
            if(a === 'next') gotoStep(state.step+1);
            if(a === 'prev') gotoStep(state.step-1);
        }));

        refs.form.addEventListener('submit', (e) => {
            e.preventDefault();
            collectProfileFromForm();
            computeAndShow(state.profile);
        });

        refs.exportTop && refs.exportTop.addEventListener('click', exportPDF);
        refs.exportBottom && refs.exportBottom.addEventListener('click', exportPDF);
        refs.resetBtn && refs.resetBtn.addEventListener('click', ()=>{ localStorage.removeItem('careermatch_last'); location.reload(); });
        refs.backToForm && refs.backToForm.addEventListener('click', ()=>{ refs.resultsSection.classList.add('hidden'); gotoStep(1); window.scrollTo({top:0,behavior:'smooth'}); });
        refs.sendEmail && refs.sendEmail.addEventListener('click', ()=>{ alert('Email sending is a placeholder — implement via backend / email service.'); });
        refs.careersList && refs.careersList.addEventListener('click', (e)=>{ const card = e.target.closest('.career-card'); if(card) card.classList.toggle('expanded'); });
    };

    // ---- Firebase hooks (placeholder) ----
    const firebaseHooks = {
        init: () => {
            console.info('Firebase hooks ready — add your config and Firestore logic where indicated.');
        }
    };

    // ---- Bootstrap ----
    const init = () => {
        loadFromLocal();
        populateOptions();
        restoreFormFromState();
        attachEvents();
        firebaseHooks.init();
        updateProgress();
    };

    return { init };
})();

document.addEventListener('DOMContentLoaded', ()=> App.init());