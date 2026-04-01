import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../utils/api';

/* ── tiny helpers ── */
const Spinner = ({ size = 18, color = '#0A66C2' }) => (
  <span style={{ display:'inline-block', width:size, height:size, borderRadius:'50%', border:`2px solid ${color}22`, borderTopColor:color, animation:'rp-spin .7s linear infinite', flexShrink:0 }} />
);

const Tag = ({ children, color='#0A66C2', bg='#EEF3F8' }) => (
  <span style={{ padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:600, color, background:bg, border:`1px solid ${color}33` }}>{children}</span>
);

const typeColor = { 'Full-time':'#057642', 'Part-time':'#915907', 'Contract':'#6E3DC2', 'Internship':'#0A66C2', 'Freelance':'#B00020' };
const typeBg   = { 'Full-time':'#E9F5EE', 'Part-time':'#FEF3DE', 'Contract':'#F0EBF8', 'Internship':'#EEF3F8', 'Freelance':'#FDE8E8' };

/* ── field/input helpers ── */
const Field = ({ label, children }) => (
  <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
    <label style={{ fontSize:11, fontWeight:700, color:'#64748B', textTransform:'uppercase', letterSpacing:'.06em' }}>{label}</label>
    {children}
  </div>
);
const Input = (props) => (
  <input style={{ width:'100%', padding:'8px 11px', fontSize:13, color:'#0F172A', border:'1px solid #CBD5E1', borderRadius:7, outline:'none', background:'#fff', boxSizing:'border-box', fontFamily:'inherit' }}
    onFocus={e=>{e.target.style.borderColor='#0A66C2';e.target.style.boxShadow='0 0 0 3px rgba(10,102,194,.1)'}}
    onBlur={e=>{e.target.style.borderColor='#CBD5E1';e.target.style.boxShadow='none'}} {...props} />
);
const Textarea = (props) => (
  <textarea style={{ width:'100%', padding:'8px 11px', fontSize:13, color:'#0F172A', border:'1px solid #CBD5E1', borderRadius:7, outline:'none', background:'#fff', boxSizing:'border-box', resize:'vertical', lineHeight:1.55, fontFamily:'inherit' }}
    onFocus={e=>{e.target.style.borderColor='#0A66C2';e.target.style.boxShadow='0 0 0 3px rgba(10,102,194,.1)'}}
    onBlur={e=>{e.target.style.borderColor='#CBD5E1';e.target.style.boxShadow='none'}} {...props} />
);

const SOCIAL = [
  { key:'linkedin', label:'LinkedIn', color:'#0A66C2', bg:'#EEF3F8', icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg> },
  { key:'github',   label:'GitHub',   color:'#24292e', bg:'#F3F4F6', icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg> },
  { key:'portfolio',label:'Portfolio', color:'#7C3AED', bg:'#F5F3FF', icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg> },
];

/* ── Job Card (recruiter view) ── */
const RecruiterJobCard = ({ job }) => {
  const navigate = useNavigate();
  const daysAgo = Math.floor((Date.now() - new Date(job.createdAt)) / 86400000);
  return (
    <div style={{ background:'#fff', border:'1px solid #E2E8F0', borderRadius:12, padding:'16px 18px', transition:'all .2s', cursor:'default' }}
      onMouseEnter={e=>{ e.currentTarget.style.borderColor='#0A66C2'; e.currentTarget.style.boxShadow='0 4px 16px rgba(10,102,194,.1)'; }}
      onMouseLeave={e=>{ e.currentTarget.style.borderColor='#E2E8F0'; e.currentTarget.style.boxShadow='none'; }}>
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:12 }}>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap', marginBottom:4 }}>
            <h3 style={{ margin:0, fontSize:14, fontWeight:700, color:'#0F172A' }}>{job.title}</h3>
            <span style={{ fontSize:11, fontWeight:600, padding:'2px 8px', borderRadius:12, background:typeBg[job.type]||'#F1F5F9', color:typeColor[job.type]||'#475569' }}>{job.type}</span>
            <span style={{ fontSize:11, fontWeight:500, padding:'2px 8px', borderRadius:12, background: job.status==='active' ? '#E9F5EE' : '#FDE8E8', color: job.status==='active' ? '#057642' : '#B00020' }}>{job.status}</span>
          </div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:'4px 12px', fontSize:12, color:'#64748B', marginBottom:8 }}>
            <span style={{ display:'flex', alignItems:'center', gap:4 }}>
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              {job.location}
            </span>
            {job.workMode && (
              <span style={{ display:'flex', alignItems:'center', gap:4 }}>
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                {job.workMode}
              </span>
            )}
            {job.salary && job.salary !== 'Not disclosed' && (
              <span style={{ display:'flex', alignItems:'center', gap:4 }}>
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                {job.salary}
              </span>
            )}
            <span style={{ display:'flex', alignItems:'center', gap:4 }}>
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              {daysAgo === 0 ? 'Today' : `${daysAgo}d ago`}
            </span>
          </div>
          {job.skills?.length > 0 && (
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {job.skills.slice(0,4).map(s=><Tag key={s}>{s}</Tag>)}
              {job.skills.length > 4 && <Tag color="#475569" bg="#F1F5F9">+{job.skills.length-4}</Tag>}
            </div>
          )}
        </div>
        <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:6, flexShrink:0 }}>
          <div style={{ textAlign:'center', background:'#F8FAFC', border:'1px solid #E2E8F0', borderRadius:8, padding:'6px 12px' }}>
            <p style={{ margin:0, fontSize:20, fontWeight:800, color:'#0A66C2', lineHeight:1 }}>{job.applicantCount||0}</p>
            <p style={{ margin:0, fontSize:10, fontWeight:600, color:'#94A3B8', textTransform:'uppercase', letterSpacing:'.05em' }}>Applicants</p>
          </div>
        </div>
      </div>
      <div style={{ display:'flex', gap:8, marginTop:12, paddingTop:12, borderTop:'1px solid #F1F5F9' }}>
        <button onClick={()=>navigate(`/jobs/${job._id}/applications`)}
          style={{ flex:1, padding:'7px 0', background:'#0A66C2', color:'#fff', border:'none', borderRadius:8, fontSize:12, fontWeight:600, cursor:'pointer', transition:'background .15s' }}
          onMouseEnter={e=>e.target.style.background='#004182'} onMouseLeave={e=>e.target.style.background='#0A66C2'}>
          View Applications
        </button>
        <button onClick={()=>navigate(`/jobs/${job._id}/edit`)}
          style={{ padding:'7px 14px', background:'#fff', color:'#0A66C2', border:'1.5px solid #0A66C2', borderRadius:8, fontSize:12, fontWeight:600, cursor:'pointer' }}>
          Edit
        </button>
        <button onClick={()=>navigate(`/jobs/${job._id}`)}
          style={{ padding:'7px 14px', background:'#F8FAFC', color:'#475569', border:'1px solid #E2E8F0', borderRadius:8, fontSize:12, fontWeight:600, cursor:'pointer' }}>
          Preview
        </button>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════
   MAIN RECRUITER PROFILE
══════════════════════════════════════════════ */
const RecruiterProfile = ({ profile, setProfile, updateUser }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [editing, setEditing]     = useState(false);
  const [saving, setSaving]       = useState(false);
  const [form, setForm]           = useState({});
  const [avatarBusy, setAvatarBusy]     = useState(false);
  const [showAvatarMenu, setShowAvatarMenu] = useState(false);
  const [myJobs, setMyJobs]       = useState([]);
  const [jobsLoading, setJobsLoading] = useState(false);
  const [jobsFetched, setJobsFetched] = useState(false);
  const [stats, setStats]         = useState({ posted:0, applicants:0 });

  const avatarInputRef = useRef(null);
  const avatarMenuRef  = useRef(null);

  /* close avatar menu on outside click */
  useEffect(() => {
    const fn = e => { if (avatarMenuRef.current && !avatarMenuRef.current.contains(e.target)) setShowAvatarMenu(false); };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  /* sync form when profile loads */
  useEffect(() => syncForm(profile), [profile]);

  /* fetch stats once */
  useEffect(() => {
    api.get('/jobs/my/jobs').then(res => {
      const jobs = res.data || [];
      const applicants = jobs.reduce((a,j) => a + (j.applicantCount||0), 0);
      setStats({ posted: jobs.length, applicants });
    }).catch(()=>{});
  }, []);

  const syncForm = p => {
    if (!p) return;
    setForm({
      name: p.name||'', headline: p.headline||'', phone: p.phone||'', location: p.location||'',
      bio: p.bio||'', companyName: p.companyName||'', companyWebsite: p.companyWebsite||'',
      companyDescription: p.companyDescription||'',
      linkedin: p.socialLinks?.linkedin||'', github: p.socialLinks?.github||'', portfolio: p.socialLinks?.portfolio||'',
    });
  };

  const hc = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(), headline: form.headline.trim(), phone: form.phone.trim(),
        location: form.location.trim(), bio: form.bio.trim(),
        companyName: form.companyName.trim(), companyWebsite: form.companyWebsite.trim(),
        companyDescription: form.companyDescription.trim(),
        socialLinks: { linkedin: form.linkedin.trim(), github: form.github.trim(), portfolio: form.portfolio.trim() }
      };
      const { data } = await api.put('/users/me', payload);
      const updated = data.user || data;
      setProfile(updated); syncForm(updated);
      if (updateUser) updateUser({ name: updated.name });
      setEditing(false);
      toast.success('Profile saved!');
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Failed to save.');
    } finally { setSaving(false); }
  };

  const handleAvatarUpload = async e => {
    const file = e.target.files?.[0]; if (!file) return;
    setAvatarBusy(true); setShowAvatarMenu(false);
    const fd = new FormData(); fd.append('avatar', file);
    try {
      const { data } = await api.post('/users/me/avatar', fd, { headers:{ 'Content-Type':'multipart/form-data' } });
      setProfile(p => ({ ...p, avatar: data.avatar }));
      updateUser({ avatar: data.avatar });
      toast.success('Photo updated!');
    } catch (err) { toast.error(err.response?.data?.msg || 'Upload failed'); }
    finally { setAvatarBusy(false); if (avatarInputRef.current) avatarInputRef.current.value=''; }
  };

  const handleAvatarDelete = async () => {
    if (!window.confirm('Remove profile photo?')) return;
    setAvatarBusy(true); setShowAvatarMenu(false);
    try {
      await api.delete('/users/me/avatar');
      setProfile(p => ({ ...p, avatar: null }));
      updateUser({ avatar: null });
      toast.success('Photo removed.');
    } catch (err) { toast.error(err.response?.data?.msg || 'Delete failed'); }
    finally { setAvatarBusy(false); }
  };

  const loadJobs = async () => {
    if (jobsFetched) return;
    setJobsLoading(true);
    try {
      const { data } = await api.get('/jobs/my/jobs');
      setMyJobs(data || []);
      setJobsFetched(true);
    } catch { toast.error('Could not load jobs.'); }
    finally { setJobsLoading(false); }
  };

  const handleTabChange = tab => {
    setActiveTab(tab);
    if (tab === 'jobs') loadJobs();
  };

  const avatarUrl  = profile?.avatar ? `/api/files/avatar/${profile.avatar}` : null;
  const initials   = profile?.name?.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2) || 'R';
  const joinedYear = profile?.createdAt ? new Date(profile.createdAt).getFullYear() : '—';

  return (
    <div style={{ background:'#F1F5F9', minHeight:'100vh', fontFamily:"'Inter','Segoe UI',system-ui,sans-serif" }}>
      <style>{`
        @keyframes rp-spin { to { transform:rotate(360deg); } }
        @keyframes rp-fade { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        .rp-wrap { max-width:980px; margin:0 auto; padding:24px 16px 60px; animation:rp-fade .3s ease; }
        .rp-grid { display:grid; grid-template-columns:1fr 300px; gap:16px; }
        @media(max-width:700px){ .rp-grid{ grid-template-columns:1fr; } }
        .rp-tab { padding:12px 20px; font-size:13px; font-weight:600; background:none; border:none; cursor:pointer; color:#64748B; border-bottom:2.5px solid transparent; transition:all .15s; }
        .rp-tab.active { color:#0A66C2; border-bottom-color:#0A66C2; }
        .rp-tab:hover:not(.active){ color:#0F172A; }
        .rp-avatar-item { display:flex; align-items:center; gap:10px; width:100%; padding:10px 14px; background:none; border:none; font-size:13px; cursor:pointer; color:#0F172A; text-align:left; }
        .rp-avatar-item:hover { background:#F8FAFC; }
        .rp-card { background:#fff; border-radius:12px; border:1px solid #E2E8F0; margin-bottom:16px; }
        .rp-card-header { display:flex; align-items:center; justify-content:space-between; padding:14px 18px; border-bottom:1px solid #F1F5F9; }
        .rp-edit-btn { background:none; border:none; cursor:pointer; padding:5px; border-radius:6px; color:#94A3B8; display:flex; transition:all .15s; }
        .rp-edit-btn:hover { background:#F1F5F9; color:#0A66C2; }
      `}</style>

      <div className="rp-wrap">

        {/* ══ HERO CARD ══ */}
        <div className="rp-card" style={{ overflow:'hidden', marginBottom:16 }}>
          {/* Cover */}
          <div style={{ height:130, background:'linear-gradient(135deg,#0A66C2 0%,#1e3a8a 60%,#312e81 100%)', position:'relative', overflow:'hidden' }}>
            <div style={{ position:'absolute', right:-40, top:-40, width:220, height:220, borderRadius:'50%', background:'rgba(255,255,255,.06)' }} />
            <div style={{ position:'absolute', left:'30%', bottom:-30, width:160, height:160, borderRadius:'50%', background:'rgba(255,255,255,.04)' }} />
            {/* Recruiter badge bottom right */}
            <div style={{ position:'absolute', bottom:12, right:16, background:'rgba(255,255,255,.15)', backdropFilter:'blur(8px)', border:'1px solid rgba(255,255,255,.25)', borderRadius:20, padding:'4px 12px', display:'flex', alignItems:'center', gap:6 }}>
              <svg width="12" height="12" fill="#fff" viewBox="0 0 20 20"><path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/></svg>
              <span style={{ fontSize:11, fontWeight:700, color:'#fff', letterSpacing:'.04em' }}>RECRUITER</span>
            </div>
          </div>

          <div style={{ padding:'0 20px 20px' }}>
            {/* Avatar row */}
            <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:10, marginTop:-46, marginBottom:16 }}>

              {/* Avatar */}
              <div ref={avatarMenuRef} style={{ position:'relative' }}>
                <div style={{ width:92, height:92, borderRadius:'50%', border:'4px solid #fff', background: avatarUrl ? 'transparent' : 'linear-gradient(135deg,#0A66C2,#1e3a8a)', overflow:'hidden', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 4px 14px rgba(0,0,0,.18)', flexShrink:0 }}>
                  {avatarBusy ? <Spinner size={30} /> : avatarUrl ? <img src={avatarUrl} alt="avatar" style={{ width:'100%', height:'100%', objectFit:'cover' }} /> : <span style={{ fontSize:28, fontWeight:800, color:'#fff' }}>{initials}</span>}
                </div>
                <button onClick={()=>setShowAvatarMenu(v=>!v)} title="Change photo"
                  style={{ position:'absolute', bottom:2, right:2, width:26, height:26, borderRadius:'50%', background:'#0A66C2', border:'2px solid #fff', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 2px 6px rgba(0,0,0,.2)' }}>
                  <svg width="12" height="12" fill="none" stroke="#fff" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </button>
                {showAvatarMenu && (
                  <div style={{ position:'absolute', top:'calc(100% + 8px)', left:0, background:'#fff', border:'1px solid #E2E8F0', borderRadius:10, boxShadow:'0 8px 24px rgba(0,0,0,.12)', zIndex:200, minWidth:180, overflow:'hidden', animation:'rp-fade .15s ease' }}>
                    <label className="rp-avatar-item" style={{ cursor:'pointer' }}>
                      <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                      {profile?.avatar ? 'Change photo' : 'Upload photo'}
                      <input type="file" accept="image/jpeg,image/png,image/webp" ref={avatarInputRef} style={{ display:'none' }} onChange={handleAvatarUpload} disabled={avatarBusy} />
                    </label>
                    {profile?.avatar && <>
                      <div style={{ height:1, background:'#F1F5F9' }} />
                      <button className="rp-avatar-item" onClick={handleAvatarDelete} style={{ color:'#DC2626' }}>
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        Remove photo
                      </button>
                    </>}
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div style={{ display:'flex', gap:8 }}>
                {editing ? (
                  <>
                    <button type="button" onClick={()=>{ setEditing(false); syncForm(profile); }}
                      style={{ padding:'7px 18px', borderRadius:20, fontSize:13, fontWeight:600, background:'#fff', color:'#444', border:'1.5px solid #D1D5DB', cursor:'pointer' }}>Cancel</button>
                    <button type="button" onClick={handleSave} disabled={saving}
                      style={{ padding:'7px 18px', borderRadius:20, fontSize:13, fontWeight:600, background:'#0A66C2', color:'#fff', border:'none', cursor: saving ? 'not-allowed':'pointer', opacity: saving ? .7:1, display:'flex', alignItems:'center', gap:6 }}>
                      {saving && <Spinner size={13} color="#fff" />} Save changes
                    </button>
                  </>
                ) : (
                  <button type="button" onClick={()=>setEditing(true)}
                    style={{ padding:'7px 18px', borderRadius:20, fontSize:13, fontWeight:600, background:'#fff', color:'#0A66C2', border:'1.5px solid #0A66C2', cursor:'pointer', display:'flex', alignItems:'center', gap:6 }}>
                    <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                    Edit profile
                  </button>
                )}
              </div>
            </div>

            {/* Name / meta */}
            {editing ? (
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:12, marginBottom:4 }}>
                <Field label="Full name"><Input name="name" value={form.name} onChange={hc} /></Field>
                <Field label="Designation"><Input name="headline" value={form.headline} onChange={hc} placeholder="e.g. Senior HR Manager" /></Field>
                <Field label="Location"><Input name="location" value={form.location} onChange={hc} placeholder="City, Country" /></Field>
                <Field label="Phone"><Input name="phone" value={form.phone} onChange={hc} placeholder="+91 99999 99999" /></Field>
              </div>
            ) : (
              <div>
                <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap', marginBottom:4 }}>
                  <h1 style={{ margin:0, fontSize:22, fontWeight:800, color:'#0F172A' }}>{profile?.name}</h1>
                  <span style={{ fontSize:11, fontWeight:700, padding:'3px 10px', borderRadius:20, background:'#EEF3F8', color:'#0A66C2' }}>Recruiter</span>
                </div>
                {profile?.headline && <p style={{ margin:'0 0 6px', fontSize:14, color:'#475569', fontWeight:500 }}>{profile.headline}</p>}
                {profile?.companyName && (
                  <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:8 }}>
                    <div style={{ width:22, height:22, borderRadius:4, background:'#EEF3F8', display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <svg width="13" height="13" fill="none" stroke="#0A66C2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                    </div>
                    <span style={{ fontSize:13, fontWeight:600, color:'#0F172A' }}>{profile.companyName}</span>
                  </div>
                )}
                <div style={{ display:'flex', flexWrap:'wrap', gap:'4px 14px' }}>
                  {profile?.location && (
                    <span style={{ fontSize:12, color:'#64748B', display:'flex', alignItems:'center', gap:4 }}>
                      <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                      {profile.location}
                    </span>
                  )}
                  {profile?.phone && (
                    <span style={{ fontSize:12, color:'#64748B', display:'flex', alignItems:'center', gap:4 }}>
                      <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                      {profile.phone}
                    </span>
                  )}
                  {profile?.email && (
                    <span style={{ fontSize:12, color:'#64748B', display:'flex', alignItems:'center', gap:4 }}>
                      <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                      {profile.email}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Stats bar */}
            {!editing && (
              <div style={{ display:'flex', gap:1, marginTop:18, paddingTop:16, borderTop:'1px solid #F1F5F9' }}>
                {[
                  { label:'Jobs Posted',     value: stats.posted },
                  { label:'Total Applicants', value: stats.applicants },
                  { label:'Hiring Since',     value: joinedYear },
                ].map((s,i) => (
                  <div key={s.label} style={{ flex:1, textAlign:'center', padding:'8px 0', borderRight: i<2 ? '1px solid #F1F5F9' : 'none' }}>
                    <p style={{ margin:0, fontSize:20, fontWeight:800, color:'#0A66C2', lineHeight:1 }}>{s.value}</p>
                    <p style={{ margin:'3px 0 0', fontSize:11, fontWeight:600, color:'#94A3B8', textTransform:'uppercase', letterSpacing:'.05em' }}>{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tabs */}
          {!editing && (
            <div style={{ display:'flex', borderTop:'1px solid #F1F5F9', padding:'0 8px' }}>
              {[{ id:'overview', label:'Overview' }, { id:'jobs', label:`Jobs Posted (${stats.posted})` }].map(t => (
                <button key={t.id} className={`rp-tab${activeTab===t.id?' active':''}`} onClick={()=>handleTabChange(t.id)}>{t.label}</button>
              ))}
            </div>
          )}
        </div>

        {/* ══ TAB: OVERVIEW ══ */}
        {(activeTab === 'overview' || editing) && (
          <div className="rp-grid">
            {/* Left */}
            <div>
              {/* About */}
              <div className="rp-card">
                <div className="rp-card-header">
                  <span style={{ fontSize:14, fontWeight:700, color:'#0F172A' }}>About</span>
                  {!editing && (
                    <button className="rp-edit-btn" onClick={()=>setEditing(true)}>
                      <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                    </button>
                  )}
                </div>
                <div style={{ padding:'14px 18px' }}>
                  {editing
                    ? <Textarea name="bio" value={form.bio} onChange={hc} rows={4} placeholder="Write a short professional summary…" />
                    : <p style={{ margin:0, fontSize:13, color: profile?.bio ? '#334155' : '#94A3B8', lineHeight:1.7, fontStyle: profile?.bio ? 'normal' : 'italic' }}>{profile?.bio || 'No summary yet. Click "Edit profile" to add one.'}</p>}
                </div>
              </div>

              {/* Company Info */}
              <div className="rp-card">
                <div className="rp-card-header">
                  <span style={{ fontSize:14, fontWeight:700, color:'#0F172A' }}>Company Info</span>
                  {!editing && (
                    <button className="rp-edit-btn" onClick={()=>setEditing(true)}>
                      <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                    </button>
                  )}
                </div>
                <div style={{ padding:'14px 18px' }}>
                  {editing ? (
                    <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                        <Field label="Company name"><Input name="companyName" value={form.companyName} onChange={hc} /></Field>
                        <Field label="Website"><Input name="companyWebsite" value={form.companyWebsite} onChange={hc} placeholder="https://…" /></Field>
                      </div>
                      <Field label="About the company"><Textarea name="companyDescription" value={form.companyDescription} onChange={hc} rows={4} /></Field>
                    </div>
                  ) : (
                    <>
                      {profile?.companyName ? (
                        <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:12, padding:'12px 14px', background:'#F8FAFC', borderRadius:10, border:'1px solid #E2E8F0' }}>
                          <div style={{ width:48, height:48, borderRadius:10, background:'linear-gradient(135deg,#EEF3F8,#DBEAFE)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, fontWeight:800, color:'#0A66C2', flexShrink:0 }}>
                            {profile.companyName[0].toUpperCase()}
                          </div>
                          <div>
                            <p style={{ margin:0, fontSize:15, fontWeight:700, color:'#0F172A' }}>{profile.companyName}</p>
                            {profile.companyWebsite && (
                              <a href={profile.companyWebsite} target="_blank" rel="noreferrer" style={{ fontSize:12, color:'#0A66C2', textDecoration:'none', display:'flex', alignItems:'center', gap:4 }}>
                                <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.826a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>
                                {profile.companyWebsite.replace(/^https?:\/\//, '')}
                              </a>
                            )}
                          </div>
                        </div>
                      ) : null}
                      <p style={{ margin:0, fontSize:13, color: profile?.companyDescription ? '#334155' : '#94A3B8', lineHeight:1.7, fontStyle: profile?.companyDescription ? 'normal' : 'italic' }}>
                        {profile?.companyDescription || 'No company description added yet.'}
                      </p>
                    </>
                  )}
                </div>
              </div>

              {/* Social Links (editing) */}
              {editing && (
                <div className="rp-card">
                  <div className="rp-card-header"><span style={{ fontSize:14, fontWeight:700, color:'#0F172A' }}>Social Links</span></div>
                  <div style={{ padding:'14px 18px', display:'flex', flexDirection:'column', gap:10 }}>
                    {SOCIAL.map(s => (
                      <Field key={s.key} label={s.label}><Input name={s.key} value={form[s.key]} onChange={hc} placeholder={`${s.label.toLowerCase()}.com/…`} /></Field>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right sidebar */}
            <div>
              {/* Quick Post Job CTA */}
              <div style={{ background:'linear-gradient(135deg,#0A66C2,#1e3a8a)', borderRadius:12, padding:'18px 16px', marginBottom:16, textAlign:'center' }}>
                <div style={{ width:44, height:44, borderRadius:12, background:'rgba(255,255,255,.15)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 10px' }}>
                  <svg width="22" height="22" fill="none" stroke="#fff" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
                </div>
                <p style={{ margin:'0 0 4px', fontSize:14, fontWeight:700, color:'#fff' }}>Post a New Job</p>
                <p style={{ margin:'0 0 12px', fontSize:12, color:'rgba(255,255,255,.7)' }}>Find your next great hire today</p>
                <Link to="/jobs/create" style={{ display:'inline-block', padding:'8px 20px', background:'#fff', color:'#0A66C2', borderRadius:20, fontSize:13, fontWeight:700, textDecoration:'none' }}>Post Job</Link>
              </div>

              {/* Social Links view */}
              {!editing && (
                <div className="rp-card">
                  <div className="rp-card-header">
                    <span style={{ fontSize:14, fontWeight:700, color:'#0F172A' }}>Social Links</span>
                    {!editing && (
                      <button className="rp-edit-btn" onClick={()=>setEditing(true)}>
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                      </button>
                    )}
                  </div>
                  <div style={{ padding:'12px 16px', display:'flex', flexDirection:'column', gap:8 }}>
                    {SOCIAL.map(s => {
                      const url = profile?.socialLinks?.[s.key];
                      const href = url ? (url.startsWith('http') ? url : `https://${url}`) : null;
                      return (
                        <a key={s.key} href={href||'#'} target={href?'_blank':'_self'} rel="noreferrer"
                          style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 10px', borderRadius:8, border:'1px solid #E2E8F0', background:'#fff', textDecoration:'none', opacity: url?1:.55, cursor:url?'pointer':'default', pointerEvents:url?'auto':'none', transition:'all .15s' }}
                          onMouseEnter={e=>{ if(url){ e.currentTarget.style.borderColor='#94A3B8'; e.currentTarget.style.boxShadow='0 2px 8px rgba(0,0,0,.06)'; }}}
                          onMouseLeave={e=>{ e.currentTarget.style.borderColor='#E2E8F0'; e.currentTarget.style.boxShadow='none'; }}>
                          <div style={{ width:32, height:32, borderRadius:7, background:s.bg, color:s.color, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>{s.icon}</div>
                          <div style={{ minWidth:0 }}>
                            <p style={{ margin:0, fontSize:13, fontWeight:600, color:'#0F172A' }}>{s.label}</p>
                            <p style={{ margin:0, fontSize:11, color: url?'#0A66C2':'#94A3B8', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                              {url ? url.replace(/^https?:\/\//, '') : 'Not added yet'}
                            </p>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Account info */}
              <div className="rp-card">
                <div className="rp-card-header"><span style={{ fontSize:14, fontWeight:700, color:'#0F172A' }}>Account</span></div>
                <div style={{ padding:'12px 16px', display:'flex', flexDirection:'column', gap:8 }}>
                  {[
                    { label:'Email', value: profile?.email, icon: <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg> },
                    { label:'Role',  value: profile?.role,  icon: <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg> },
                    { label:'Member since', value: joinedYear, icon: <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg> },
                  ].map(row => (
                    <div key={row.label} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 10px', borderRadius:8, background:'#F8FAFC', border:'1px solid #F1F5F9' }}>
                      <span style={{ color:'#64748B', display:'flex' }}>{row.icon}</span>
                      <div>
                        <p style={{ margin:0, fontSize:10, fontWeight:700, color:'#94A3B8', textTransform:'uppercase', letterSpacing:'.06em' }}>{row.label}</p>
                        <p style={{ margin:0, fontSize:12, fontWeight:600, color:'#0F172A', textTransform:'capitalize' }}>{row.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══ TAB: JOBS POSTED ══ */}
        {activeTab === 'jobs' && !editing && (
          <div style={{ animation:'rp-fade .3s ease' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
              <h2 style={{ margin:0, fontSize:15, fontWeight:700, color:'#0F172A' }}>Your Job Postings</h2>
              <Link to="/jobs/create" style={{ display:'inline-flex', alignItems:'center', gap:6, padding:'7px 16px', background:'#0A66C2', color:'#fff', borderRadius:20, fontSize:13, fontWeight:600, textDecoration:'none' }}>
                <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4"/></svg>
                Post Job
              </Link>
            </div>

            {jobsLoading ? (
              <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                {[1,2,3].map(n => (
                  <div key={n} style={{ background:'#fff', border:'1px solid #E2E8F0', borderRadius:12, padding:'20px 18px', height:120, display:'flex', flexDirection:'column', gap:10 }}>
                    <div style={{ height:14, background:'linear-gradient(90deg,#F1F5F9 25%,#E2E8F0 50%,#F1F5F9 75%)', backgroundSize:'400% 100%', animation:'rp-spin 1.5s ease infinite', borderRadius:7, width:'60%' }} />
                    <div style={{ height:10, background:'#F1F5F9', borderRadius:7, width:'40%' }} />
                    <div style={{ height:10, background:'#F1F5F9', borderRadius:7, width:'80%' }} />
                  </div>
                ))}
              </div>
            ) : myJobs.length === 0 ? (
              <div style={{ background:'#fff', border:'2px dashed #E2E8F0', borderRadius:12, padding:'48px 24px', textAlign:'center' }}>
                <div style={{ width:56, height:56, borderRadius:12, background:'#EEF3F8', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 14px' }}>
                  <svg width="28" height="28" fill="none" stroke="#0A66C2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </div>
                <p style={{ margin:'0 0 4px', fontSize:15, fontWeight:700, color:'#0F172A' }}>No jobs posted yet</p>
                <p style={{ margin:'0 0 16px', fontSize:13, color:'#64748B' }}>Start attracting talent by posting your first job opening.</p>
                <Link to="/jobs/create" style={{ display:'inline-block', padding:'8px 22px', background:'#0A66C2', color:'#fff', borderRadius:20, fontSize:13, fontWeight:700, textDecoration:'none' }}>Post Your First Job</Link>
              </div>
            ) : (
              <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                {myJobs.map(job => <RecruiterJobCard key={job._id} job={job} />)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecruiterProfile;
