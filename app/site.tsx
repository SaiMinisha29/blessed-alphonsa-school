"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
const temporaryImages = [
  {
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
    alt: "Teacher and students learning in a classroom",
  },
  {
    src: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=80",
    alt: "Children participating in a learning activity",
  },
  {
    src: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80",
    alt: "Books arranged in a school library",
  },
  {
    src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80",
    alt: "Teacher supporting students during classroom learning",
  },
  {
    src: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
    alt: "Students participating in a science activity",
  },
  {
    src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80",
    alt: "Students participating in a yoga and wellbeing activity",
  },
  {
    src: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80",
    alt: "Dance and performing arts activity",
  },
  {
    src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80",
    alt: "Students participating in sports",
  },
  {
    src: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
    alt: "Educational campus building",
  },
  {
    src: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
    alt: "Library shelves filled with books",
  },
  {
    src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
    alt: "School cultural event and stage programme",
  },
  {
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
    alt: "Students celebrating an educational milestone",
  },
];
const pages:any={
  about:{label:"Our school",title:"A place where every child is known and every effort matters.",intro:"Blessed Alphonsa Convent High School is an English-medium, co-educational learning community serving Kindergarten through Secondary school in Ramakrishnapur.",sections:[["Our story","Founded in [Year established], the school’s story is shaped by a commitment to accessible education, disciplined learning and compassionate relationships."],["Vision","To form confident, curious and responsible young people who use knowledge with wisdom and kindness."],["Mission","To combine State syllabus mastery with communication, reasoning, creativity, wellbeing and values in a safe school culture."],["Principal’s message","[Principal’s name] · Photograph and verified message to be added by the school."],["Our values","Faith grounds purpose. Knowledge opens possibilities. Character guides every choice."],["A caring campus","Predictable routines, attentive teachers and clear parent communication help children feel secure, respected and ready to learn."]]},
  academics:{label:"Academic programme",title:"Strong fundamentals. Deeper thinking. A balanced school day.",intro:"The Telangana State syllabus anchors a coherent programme of English-medium teaching, assessment, revision, practical work and personal support.",sections:[["Kindergarten","Language, number sense, movement, creativity and school readiness through purposeful play."],["Primary","Fluency in reading, writing and mathematics, with curiosity-led science and active classroom learning."],["Upper Primary","Stronger subject concepts, independent study habits, research, presentation and reasoning."],["Secondary","State syllabus mastery, examination readiness, structured revision and thoughtful career awareness."],["Assessment & support","Formative checks, school examinations, projects, feedback, remedial support and enrichment are planned as one cycle."],["Parent communication","Progress conversations translate marks and observations into clear next steps for home and school."]]},
  "iit-foundation":{label:"IIT Foundation",title:"Conceptual strength without unnecessary pressure.",intro:"The programme develops mathematical reasoning, scientific thinking and problem-solving alongside, never in place of, regular State syllabus learning.",sections:[["What it means","Students learn to connect concepts, explain methods and approach unfamiliar problems with patience."],["Mathematics","Number relationships, patterns, algebraic thinking, geometry and multi-step application."],["Science","Observation, cause and effect, scientific vocabulary, experiments and real-world application."],["Reasoning practice","Age-appropriate puzzles and Olympiad-style questions strengthen analysis without promising ranks or admissions."],["Protected balance","Foundation practice is integrated into a coordinated timetable so school examinations and wellbeing remain protected."],["Programme details","Eligible classes: [To be verified] · Weekly schedule: [To be verified] · Faculty: [To be verified]."]]},
  "learning-outcomes":{label:"Learning outcomes",title:"Clear growth at every stage.",intro:"Outcomes describe what children should understand, communicate, apply and practise. They are not invented percentages or rank claims.",sections:[["Kindergarten","Language development · phonics · number sense · motor skills · social confidence · creativity · independence · good habits"],["Primary","Reading comprehension · writing · mathematical fluency · scientific curiosity · communication · collaboration · responsibility"],["Upper Primary","Conceptual understanding · reasoning · research · presentation · problem-solving · independent learning · digital awareness"],["Secondary","Syllabus mastery · examination readiness · IIT Foundation thinking · career awareness · leadership · time management · citizenship"]]},
  kindergarten:{label:"Early years",title:"Wonder, language and belonging come before pressure.",intro:"Our kindergarten differs through purposeful play, language-rich classrooms, caring routines and a balanced approach to school readiness.",sections:[["Play with purpose","Activity stations turn play into attention, vocabulary, independence and problem-solving."],["Phonics & stories","Stories, songs, picture cards and guided games build listening and early reading confidence."],["Number sense","Children handle, sort, compare, count and notice patterns before moving to abstract notation."],["Movement & creativity","Yoga, dance, rhythm, art and outdoor play develop coordination, expression and emotional balance."],["Values in daily life","Cleanliness, gratitude, kindness and sharing are modelled and practised in ordinary routines."],["A sample day","Welcome circle · language play · activity stations · snack and habits · movement · numbers · story and reflection."]]},
  "student-life":{label:"Student life",title:"Confidence grows when children move, speak, create and serve.",intro:"Activities are part of development, not decoration. Each one is linked to a clear benefit for learning and character.",sections:[["Yoga","Concentration, posture, flexibility and emotional regulation."],["Dance & culture","Rhythm, expression, teamwork and cultural connection."],["Sports & games","Fitness, coordination, resilience, fair play and collaboration."],["Communication","Spoken English, debates, assemblies and public speaking build clarity and stage confidence."],["Leadership & service","Clubs, responsibilities and community activity turn values into action."],["Art, music & celebration","Creative work and important-day programmes give every learner ways to participate and contribute."]]},
  library:{label:"Library learning",title:"A reading culture that travels beyond the library period.",intro:"The library supports pleasure reading, subject research, project work, vocabulary and the habit of asking better questions.",sections:[["Reading programme","Age-appropriate guided reading, independent choice and regular library periods."],["Books & reference","Fiction, non-fiction and reference resources selected for different stages. Catalogue: [To be added]."],["Reader response","Book reviews, recommendations and reading challenges help children think about what they read."],["Projects & research","Teachers guide students to locate, compare and communicate information responsibly."],["Digital resources","Availability and access details: [To be verified]."],["Library gallery","Replaceable photographs of reading sessions, shelves and student work will appear here."]]},
  events:{label:"Events & calendar",title:"Important days become meaningful learning experiences.",intro:"Verified dates will be published by the school. The entries below show the planned event format and are clearly marked as placeholders.",sections:[["Upcoming events","[Date to be confirmed] · Parent meeting · School campus"],["Learning exhibitions","[Date to be confirmed] · Science and mathematics projects"],["Sports & annual day","[Date to be confirmed] · Programme details to be published"],["National days","Independence Day, Republic Day and Yoga Day activities are announced after confirmation."],["Celebrations","Teachers’ Day, Children’s Day and cultural programmes create student leadership opportunities."],["School calendar","Examination dates, holidays and meetings: [Download to be added]."]]},
  highlights:{label:"School highlights",title:"Stories worth sharing, with facts worth verifying.",intro:"This page is ready for the school to publish confirmed achievements, milestones, projects and media coverage without exaggerated claims.",sections:[["Academic highlights","[Verified academic highlight to be added]"],["Student achievements","[Verified achievement, student permission and date to be added]"],["Culture & sport","[Verified programme or result to be added]"],["IIT Foundation activity","[Classroom activity and learning purpose to be added]"],["Community projects","[Verified community initiative to be added]"],["Media gallery","Replaceable photo and video galleries with captions and dates."]]},
  alumni:{label:"Alphonsa forever",title:"Reconnect, contribute and help the next generation see further.",intro:"Former students can register their batch, share a story and volunteer for mentoring or career guidance.",sections:[["Alumni stories","Featured profiles will be published only with alumni consent."],["Batch directory","Searchable batch-wise directory available to authorised users after verification."],["Mentorship","Alumni may offer career conversations, subject insight or encouragement."],["Reunions","Confirmed alumni events and reunion announcements will be posted here."]]},
  careers:{label:"Careers",title:"Teach with purpose in a culture of care and clarity.",intro:"We welcome thoughtful educators and staff who value subject knowledge, communication, discipline and the dignity of every child.",sections:[["Teaching culture","Collaborative planning, clear expectations and reflective classroom practice."],["Professional growth","Training and development details: [To be verified]."],["Current openings","Kindergarten, Primary, Mathematics, Science, English, Social Studies, IIT Foundation, Yoga, Dance, PE, Library and Administration: [Open roles to be confirmed]."],["Recruitment process","Application · shortlist · interaction/demo · document verification · final decision."],["Equal opportunity","Applications are considered on role requirements and demonstrated suitability."]]},
  contact:{label:"Contact & visit",title:"Come and experience the school in person.",intro:"Near Super Bazar, Ramakrishnapur, Mancherial, Telangana 504301.",sections:[["School office","Phone: [School phone number] · WhatsApp: [WhatsApp number]"],["Email","[Official email address]"],["Office hours","[Office hours]"],["Directions","Near Super Bazar, Ramakrishnapur. Google Maps link: [To be added]."],["Campus visit","Use the enquiry form to request a suitable date and preferred contact method."],["Social channels","[Verified social media URLs]"]]},
  admin:{label:"Administration",title:"Secure school operations dashboard.",intro:"Authorised administrators can sign in to manage applications, requests, events and published content.",sections:[["Applications","Admissions, careers, alumni, contact and certificate request queues."],["Content","Announcements, events, galleries, testimonials, achievements and downloadable documents."],["Workflow","Search, filter, update status, add internal notes, archive and export records."],["Access","Administrator authentication and role-based permissions are required. Contact the site owner to configure access."]]}
};
const formConfigs:any={
 admissions:{title:"Apply for admission",type:"admission",fields:[["Parent or guardian name","name"],["Student name","student"],["Date of birth","dob","date"],["Gender","gender"],["Class applying for","class"],["Current school","currentSchool"],["Address","address"],["Parent phone number","phone","tel"],["Alternative phone number","altPhone","tel"],["Email address","email","email"],["Preferred contact method","contactMethod"]]},
 careers:{title:"Career application",type:"career",fields:[["Full name","name"],["Phone number","phone","tel"],["Email address","email","email"],["Address","address"],["Role applying for","role"],["Educational qualifications","qualification"],["Years of experience","experience"],["Current organisation","organisation"],["Expected salary","salary"],["Available joining date","joiningDate","date"]]},
 alumni:{title:"Alumni registration",type:"alumni",fields:[["Full name","name"],["Graduation year","year"],["Class or batch","batch"],["Phone number","phone","tel"],["Email address","email","email"],["Current city","city"],["Current profession or education","profession"]]},
 services:{title:"Certificate request",type:"certificate",fields:[["Student name","name"],["Admission number","admissionNo"],["Class","class"],["Academic year","year"],["Parent name","parent"],["Phone number","phone","tel"],["Email","email","email"],["Type of certificate","certificate"],["Reason for request","reason"],["Preferred collection method","collection"]]},
 contact:{title:"Send an enquiry",type:"contact",fields:[["Name","name"],["Phone","phone","tel"],["Email","email","email"],["Subject","subject"],["Preferred contact method","contactMethod"]]}
};


type ImageCardProps = {
  title: string;
  copy: string;
  image?: string;
  alt?: string;
  caption?: string;
  i?: number;
};

function ImageCard({
  title,
  copy,
  image,
  alt,
  caption,
  i = 0,
}: ImageCardProps) {
  const fallbackImage =
    temporaryImages[i % temporaryImages.length];

  const imageSource = image || fallbackImage.src;
  const imageAlt = alt || fallbackImage.alt;

  return (
    <article className="storyCard">
      <div className="cardImageWrap">
        <img
          className="cardImage"
          src={imageSource}
          alt={imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {!image && (
          <span className="temporaryBadge">
            Temporary stock image
          </span>
        )}
      </div>

      <div className="storyBody">
        <span className="storyNo">
          {String(i + 1).padStart(2, "0")}
        </span>

        <h3>{title}</h3>
        <p>{copy}</p>

        {caption ? (
          <small className="imageCaption">
            {caption}
          </small>
        ) : (
          <small className="imageCaption">
            Temporary stock photograph. Replace with a verified
            school image before publishing.
          </small>
        )}
      </div>
    </article>
  );
}
function Home(){const cards=[["Academics with direction","State syllabus teaching, assessment and revision provide a strong core while IIT Foundation adds conceptual depth."],["A distinctive kindergarten","Purposeful play, phonics, movement and values prepare children for school without unnecessary pressure."],["Learning beyond textbooks","Yoga, dance, communication, library learning, sport and events build confidence and character."]];return <><section className="hero"><div className="shell heroGrid"><div><div className="eyebrow">English-medium · Co-educational · Telangana State syllabus</div><h1>Learning that builds <em>bright minds</em> and kind hearts.</h1><p className="lead">A caring Kindergarten to Secondary school where academic confidence, communication, wellbeing and values grow together.</p><div className="actions"><a className="primary" href="/admissions">Apply for admission</a><a className="primary ghost" href="/academics">Explore academics</a><a className="textLink" href="/contact">Request a campus visit →</a></div></div><div className="heroImage"><div className="arch"><img className="heroPhoto" src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1400&q=85" alt="Temporary educational campus photograph" referrerPolicy="no-referrer"/><span className="temporaryBadge">Temporary stock image</span></div><div className="motto">Faith <i>•</i> Knowledge <i>•</i> Character</div></div></div></section><div className="ticker"><div className="shell"><strong>Announcement</strong><span>[Current admission dates and school announcements will appear here after office confirmation.]</span></div></div><section className="factsBand"><div className="shell facts4">{[["K–Secondary","Learning stages"],["English","Medium"],["State","Curriculum"],["Co-ed","Community"]].map(x=><div key={x[0]}><strong>{x[0]}</strong><span>{x[1]}</span></div>)}</div></section><section className="section"><div className="shell"><Heading label="Why Alphonsa" title="One school. Every dimension of growth." copy="Families need more than promises. They need to see how each part of the day contributes to knowledge, confidence and character."/><div className="grid3">{cards.map((x,i)=><ImageCard key={x[0]} title={x[0]} copy={x[1]} i={i}/>)}</div></div></section><section className="section band"><div className="shell featureGrid"><div className="visual"><span className="photoTag">Campus photograph placeholder</span><h3>A school day where thinking, movement, expression and reflection belong together.</h3></div><div><Heading label="A balanced model" title="Rigour without overload." copy="The timetable connects six learning strands instead of treating them as competing extras."/><div className="balance">{["State syllabus","School examinations","IIT Foundation","Projects","Communication","Yoga · Dance · Library"].map((x,i)=><div key={x}><b>{i+1}</b><span>{x}</span></div>)}</div></div></div></section><section className="section"><div className="shell"><Heading label="Explore the school" title="A complete picture, page by page."/><div className="grid3">{[["Kindergarten","/kindergarten","School readiness through joyful, purposeful learning."],["Learning outcomes","/learning-outcomes","Clear age-wise skills without invented percentages."],["Student life","/student-life","Activities linked to wellbeing, expression and leadership."],["Library","/library","Reading, research and curiosity as everyday habits."],["Events","/events","Verified school dates, galleries and announcements."],["Alumni","/alumni","Reconnect, mentor and share the journey."]].map((x,i)=><a className="card linkCard" href={x[1]} key={x[1]}><span className="num">0{i+1}</span><h3>{x[0]}</h3><p>{x[2]}</p><b>Explore →</b></a>)}</div></div></section><section className="section cta"><div className="shell ctaIn"><div><div className="eyebrow gold">Admissions</div><h2 className="display">Begin with a conversation and a campus visit.</h2><p>Share your child’s details and the school office will guide eligibility, documents, interaction and next steps.</p></div><a className="primary light" href="/admissions">Start an application</a></div></section></>}
function Heading({label,title,copy}:{label?:string,title:string,copy?:string}){return <div className="sectionHead">{label&&<div className="eyebrow">{label}</div>}<h2>{title}</h2>{copy&&<p>{copy}</p>}</div>}
function StandardPage({type}:{type:string}){const d=pages[type]||pages.about;return <><section className="pageHero"><div className="shell"><div className="crumb"><a href="/">Welcome</a><span>/</span>{d.label}</div><div className="eyebrow">{d.label}</div><h1>{d.title}</h1><p>{d.intro}</p></div></section><section className="section"><div className="shell"><div className="grid3">{d.sections.map((x:any,i:number)=><ImageCard key={x[0]} title={x[0]} copy={x[1]} i={i}/>)}</div>{formConfigs[type]&&<FormBlock config={formConfigs[type]}/>}</div></section>{type==="iit-foundation"&&<section className="section band"><div className="shell"><Heading label="Parent FAQs" title="A calm, transparent foundation programme."/><div className="faq">{[["Does it replace the State syllabus?","No. State syllabus learning and regular school performance remain central."],["Does it guarantee IIT admission?","No. The programme develops foundations and makes no guarantee of ranks or admission."],["How is pressure avoided?","Age-appropriate practice, coordinated scheduling and teacher observation help keep the workload balanced."]].map(x=><details key={x[0]}><summary>{x[0]}</summary><p>{x[1]}</p></details>)}</div></div></section>}</>}
function FormBlock({config}:{config:any}){const[done,setDone]=useState("");async function submit(e:any){e.preventDefault();setDone("Sending…");const body=Object.fromEntries(new FormData(e.currentTarget).entries());const res=await fetch("/api/enquiries",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...body,type:config.type})});const data=await res.json().catch(()=>({}));setDone(res.ok?`Received successfully. Reference: ${data.reference}`:(data.error||"Please check the form and try again."));if(res.ok)e.currentTarget.reset()}return <div className="formWrap"><div><div className="eyebrow">Online request</div><h2 className="display">{config.title}</h2><p>Fields marked with * are required. Details are reviewed by the school office and remain subject to verification.</p></div><form className="form" onSubmit={submit}><div className="formGrid">{config.fields.map((f:any,i:number)=><label className={`field ${i===config.fields.length-1?"full":""}`} key={f[1]}><span>{f[0]} *</span><input name={f[1]} type={f[2]||"text"} required={i<5}/></label>)}<label className="field full"><span>Message / story / cover note</span><textarea name="message" rows={5}/></label><label className="consent full"><input type="checkbox" name="consent" required/> I consent to the school using these details to process this request.</label><button className="primary" type="submit">Submit securely</button></div>{done&&<div className="success" role="status">{done}</div>}</form></div>}
function FormPage({type}:{type:string}){const base=pages[type]||{label:type,title:formConfigs[type].title,intro:"Complete the form below and the school office will respond."};return <><section className="pageHero"><div className="shell"><div className="crumb"><a href="/">Welcome</a><span>/</span>{base.label}</div><div className="eyebrow">{base.label}</div><h1>{base.title}</h1><p>{base.intro}</p></div></section><section className="section"><div className="shell">{base.sections&&<div className="grid3 compact">{base.sections.map((x:any,i:number)=><ImageCard key={x[0]} title={x[0]} copy={x[1]} i={i}/>)}</div>}<FormBlock config={formConfigs[type]}/>{type==="services"&&<div className="notice"><strong>Important:</strong> Certificate requests are issued only after verification by the school office. Submission does not guarantee approval or immediate issue.</div>}</div></section></>}
export default function SchoolSite(){const path=usePathname().split("/")[1]||"home";useEffect(()=>window.scrollTo(0,0),[path]);const forms=["admissions","careers","alumni","services","contact"];return <><Header/><main className="fade">{path==="home"?<Home/>:forms.includes(path)?<FormPage type={path}/>:<StandardPage type={path}/>}</main><Footer/></>}