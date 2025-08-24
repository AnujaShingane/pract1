import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';


export default function SignInModal({ open, onClose }) {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');


function submit(e){ e.preventDefault(); onClose(); }


return (
<AnimatePresence>
{open && (
<motion.div className="fixed inset-0 z-50 grid place-items-center p-4" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
<div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />


<motion.div
initial={{ y: 20, opacity: 0 }}
animate={{ y: 0, opacity: 1 }}
exit={{ y: 20, opacity: 0 }}
transition={{ type: 'spring', stiffness: 240, damping: 22 }}
className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-ink p-6 shadow-glow"
>
<h3 className="mb-5 text-xl font-semibold">Sign in</h3>
<form className="space-y-4" onSubmit={submit}>
<div>
<label className="mb-1 block text-sm text-white/80">Email</label>
<input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required className="w-full rounded-xl bg-white/10 px-4 py-2 outline-none ring-1 ring-white/10 focus:ring-2 focus:ring-primary/60" />
</div>
<div>
<label className="mb-1 block text-sm text-white/80">Password</label>
<input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required className="w-full rounded-xl bg-white/10 px-4 py-2 outline-none ring-1 ring-white/10 focus:ring-2 focus:ring-primary/60" />
</div>
<div className="flex items-center justify-end gap-2 pt-2">
<button type="button" onClick={onClose} className="rounded-xl border border-white/15 px-3 py-2 hover:bg-white/10">Cancel</button>
<button type="submit" className="rounded-xl bg-primary px-4 py-2 font-medium shadow-glow hover:bg-primary/90">Sign in</button>
</div>
</form>
</motion.div>
</motion.div>
)}
</AnimatePresence>
);
}