import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import fs from 'fs';

const config = JSON.parse(fs.readFileSync('./firebase-applet-config.json', 'utf-8'));
const app = initializeApp(config);
const db = getFirestore(app, config.firestoreDatabaseId);

async function checkRules() {
  const rulesSnap = await getDocs(collection(db, 'rules'));
  const roles = new Set();
  const duplicates = [];

  rulesSnap.forEach(doc => {
    const role = doc.data().role;
    if (roles.has(role)) {
      duplicates.push(doc.id);
      console.log(`Duplicate found for role: ${role}, ID: ${doc.id}`);
    } else {
      roles.add(role);
      console.log(`Kept role: ${role}, ID: ${doc.id}`);
    }
  });

  for (const id of duplicates) {
    console.log(`Deleting duplicate rule: ${id}`);
    await deleteDoc(doc(db, 'rules', id));
  }
  console.log('Done checking rules.');
  process.exit(0);
}

checkRules();
