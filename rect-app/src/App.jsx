import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import TeamMemberCard from './components/TeamMemberCard';
import SectionWrapper from './components/SectionWrapper';
import './App.css';

function App() {
  const teamMembers = [
    {
      id: 1,
      name: 'Ayaan Ahmed',
      role: 'Lead Developer',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      email: 'ayaan.ahmed@company.com'
    },
    {
      id: 2,
      name: 'Mohamed Hassan',
      role: 'UX Designer',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      email: 'mohamed.hassan@company.com'
    },
    {
      id: 3,
      name: 'Hodan Ali',
      role: 'Project Manager',
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      email: 'hodan.ali@company.com'
    },
    {
      id: 4,
      name: 'Abdirahman Jama',
      role: 'Frontend Developer',
      image: 'https://randomuser.me/api/portraits/men/75.jpg',
      email: 'abdirahman.jama@company.com'
    },
    {
      id: 5,
      name: 'Nasra Abdi',
      role: 'Backend Developer',
      image: 'https://randomuser.me/api/portraits/women/63.jpg',
      email: 'nasra.abdi@company.com'
    },
    {
      id: 6,
      name: 'Omar Farah',
      role: 'DevOps Engineer',
      image: 'https://randomuser.me/api/portraits/men/42.jpg',
      email: 'omar.farah@company.com'
    }
  ];

  return (
    <div className="app">
      <h1 className="title">Our Team</h1>
      <SectionWrapper>
        {teamMembers.map(member => (
          <TeamMemberCard 
            key={member.id}
            name={member.name}
            role={member.role}
            image={member.image}
            email={member.email}
          />
        ))}
      </SectionWrapper>
    </div>
  );
}

export default App;
























// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
