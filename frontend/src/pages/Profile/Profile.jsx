import React, { useContext, useEffect, useState, useRef } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import api from '../../utils/api';
import RecruiterProfile from './RecruiterProfile';

/* ─── constants ─────────────────────────────────────────── */
const SOCIAL = [
  { key: 'linkedin', label: 'LinkedIn', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>, color: '#0A66C2', bg: '#EEF3F8' },
  { key: 'github',   label: 'GitHub',   icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>, color: '#24292e', bg: '#F3F4F6' },
  { key: 'portfolio',label: 'Portfolio',icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>, color: '#7C3AED', bg: '#F5F3FF' },
];

/* ─── small helpers ─────────────────────────────────────── */
const Spinner = ({ size = 16, color = '#fff' }) => (
  <span style={{ display:'inline-block', width:size, height:size, borderRadius:'50%', border:`2px solid ${color}33`, borderTopColor:color, animation:'ca-spin .7s linear infinite', flexShrink:0 }} />
);

const Field = ({ label, children }) => (
  <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
    <label style={{ fontSize:11, fontWeight:700, color:'#64748B', textTransform:'uppercase', letterSpacing:'.06em' }}>{label}</label>
    {children}
  </div>
);
const Input = ({ ...props }) => (
  <input style={{ width:'100%', padding:'8px 11px', fontSize:13, color:'#0F172A', border:'1px solid #CBD5E1', borderRadius:7, outline:'none', background:'#fff', boxSizing:'border-box', fontFamily:'inherit', transition:'border-color .15s, box-shadow .15s' }}
    onFocus={e=>{ e.target.style.borderColor='#0A66C2'; e.target.style.boxShadow='0 0 0 3px rgba(10,102,194,.1)'; }}
    onBlur={e=>{ e.target.style.borderColor='#CBD5E1'; e.target.style.boxShadow='none'; }}
    {...props} />
);
const Textarea = ({ ...props }) => (
  <textarea style={{ width:'100%', padding:'8px 11px', fontSize:13, color:'#0F172A', border:'1px solid #CBD5E1', borderRadius:7, outline:'none', background:'#fff', boxSizing:'border-box', resize:'vertical', lineHeight:1.55, fontFamily:'inherit', transition:'border-color .15s, box-shadow .15s' }}
    onFocus={e=>{ e.target.style.borderColor='#0A66C2'; e.target.style.boxShadow='0 0 0 3px rgba(10,102,194,.1)'; }}
    onBlur={e=>{ e.target.style.borderColor='#CBD5E1'; e.target.style.boxShadow='none'; }}
    {...props} />
);

const Card = ({ children, style: s = {} }) => (
  <div style={{ background:'#fff', borderRadius:10, border:'1px solid #E2E8F0', overflow:'visible', ...s }}>{children}</div>
);
const CardHeader = ({ title, onEdit, editing }) => (
  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 16px', borderBottom:'1px solid #F1F5F9' }}>
    <span style={{ fontSize:14, fontWeight:700, color:'#0F172A' }}>{title}</span>
    {!editing && onEdit && (
      <button onClick={onEdit} title="Edit" style={{ background:'none', border:'none', cursor:'pointer', padding:5, borderRadius:6, color:'#94A3B8', display:'flex' }}
        onMouseEnter={e=>{ e.currentTarget.style.background='#F1F5F9'; e.currentTarget.style.color='#0A66C2'; }}
        onMouseLeave={e=>{ e.currentTarget.style.background='none'; e.currentTarget.style.color='#94A3B8'; }}>
        <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
      </button>
    )}
  </div>
);

/* ════════════════════════════════════════════════════════════
   JOBSEEKER PROFILE
   ════════════════════════════════════════════════════════════ */
const JobseekerProfile = ({ profile, setProfile, updateUser }) => {
  const [saving, setSaving]   = useState(false);
  const [editing, setEditing] = useState(false);
  const [form, setForm]       = useState({});
  const [avatarBusy, setAvatarBusy]   = useState(false);
  const [resumeBusy, setResumeBusy]   = useState(false);
  const [showAvatarMenu, setShowAvatarMenu] = useState(false);

  const avatarInputRef = useRef(null);
  const resumeInputRef = useRef(null);
  const avatarMenuRef  = useRef(null);

  useEffect(() => {
    const fn = e => { if (avatarMenuRef.current && !avatarMenuRef.current.contains(e.target)) setShowAvatarMenu(false); };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  useEffect(() => syncForm(profile), [profile]);

  const syncForm = p => {
    if (!p) return;
    setForm({
      name: p.name||'', headline: p.headline||'', phone: p.phone||'', location: p.location||'',
      bio: p.bio||'', skills: Array.isArray(p.skills) ? p.skills.join(', ') : '',
      experience: p.experience ?? 0, companyName: p.companyName||'',
      companyWebsite: p.companyWebsite||'', companyDescription: p.companyDescription||'',
      linkedin: p.socialLinks?.linkedin||'', github: p.socialLinks?.github||'', portfolio: p.socialLinks?.portfolio||'',
    });
  };

  const hc = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = {
        name: (form.name||'').trim(), headline: (form.headline||'').trim(),
        phone: (form.phone||'').trim(), location: (form.location||'').trim(),
        bio: (form.bio||'').trim(),
        skills: (form.skills||'').split(',').map(s=>s.trim()).filter(Boolean),
        experience: parseInt(form.experience)||0,
        companyName: (form.companyName||'').trim(), companyWebsite: (form.companyWebsite||'').trim(),
        companyDescription: (form.companyDescription||'').trim(),
        socialLinks: { linkedin:(form.linkedin||'').trim(), github:(form.github||'').trim(), portfolio:(form.portfolio||'').trim() }
      };
      const response = await api.put('/users/me', payload);
      const updated = response.data.user || response.data;
      setProfile(updated); syncForm(updated);
      if (updateUser) updateUser({ name: updated.name });
      setEditing(false);
      toast.success('Profile saved successfully!');
    } catch (err) {
      toast.error(err.response?.data?.msg || err.response?.data?.message || 'Failed to save profile.');
    } finally { setSaving(false); }
  };

  const handleAvatarUpload = async e => {
    const file = e.target.files?.[0]; if (!file) return;
    setAvatarBusy(true); setShowAvatarMenu(false);
    const fd = new FormData(); fd.append('avatar', file);
    try {
      const { data } = await api.post('/users/me/avatar', fd, { headers:{ 'Content-Type':'multipart/form-data' } });
      setProfile(p=>({ ...p, avatar: data.avatar }));
      updateUser({ avatar: data.avatar });
      toast.success('Profile photo updated!');
    } catch (err) { toast.error(err.response?.data?.msg || 'Upload failed'); }
    finally { setAvatarBusy(false); if (avatarInputRef.current) avatarInputRef.current.value=''; }
  };

  const handleAvatarDelete = async () => {
    if (!window.confirm('Remove your profile photo?')) return;
    setAvatarBusy(true); setShowAvatarMenu(false);
    try {
      await api.delete('/users/me/avatar');
      setProfile(p=>({ ...p, avatar: null }));
      updateUser({ avatar: null });
      toast.success('Photo removed.');
    } catch (err) { toast.error(err.response?.data?.msg || 'Delete failed'); }
    finally { setAvatarBusy(false); }
  };

  const handleResumeUpload = async e => {
    const file = e.target.files?.[0]; if (!file) return;
    setResumeBusy(true);
    const fd = new FormData(); fd.append('resume', file);
    try {
      const { data } = await api.post('/users/me/resume', fd, { headers:{ 'Content-Type':'multipart/form-data' } });
      setProfile(p=>({ ...p, resumeFileId: data.resumeFileId }));
      toast.success('Resume uploaded!');
    } catch (err) { toast.error(err.response?.data?.msg || 'Upload failed'); }
    finally { setResumeBusy(false); if (resumeInputRef.current) resumeInputRef.current.value=''; }
  };

  const handleResumeDelete = async () => {
    if (!window.confirm('Delete your resume?')) return;
    setResumeBusy(true);
    try {
      await api.delete('/users/me/resume');
      setProfile(p=>({ ...p, resumeFileId: null }));
      toast.success('Resume deleted.');
    } catch (err) { toast.error(err.response?.data?.msg || 'Delete failed'); }
    finally { setResumeBusy(false); }
  };

  const initials  = profile?.name?.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2) || 'U';
  const avatarUrl = profile?.avatar ? `/api/files/avatar/${profile.avatar}` : null;
  const resumeUrl = profile?.resumeFileId ? `/api/files/resume/${profile.resumeFileId}` : null;
  const resumeName= profile?.resumeFileId?.replace(/^resume_[^_]+_\d+_/, '') || null;

  return (
    <div style={{ background:'#F1F5F9', minHeight:'100vh', fontFamily:"'Inter','Segoe UI',system-ui,sans-serif" }}>
      <style>{`
        @keyframes ca-spin { to { transform:rotate(360deg); } }
        @keyframes ca-fade { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
        .ca-prof { max-width:900px; margin:0 auto; padding:24px 16px 48px; animation:ca-fade .3s ease; }
        .ca-grid { display:grid; grid-template-columns:minmax(0,1fr) 280px; gap:16px; }
        @media(max-width:680px){ .ca-grid{ grid-template-columns:1fr; } }
        .ca-avatar-menu-item { display:flex; align-items:center; gap:10px; width:100%; padding:10px 14px; background:none; border:none; font-size:13px; cursor:pointer; color:#0F172A; text-align:left; }
        .ca-avatar-menu-item:hover { background:#F8FAFC; }
        .ca-skill-tag { display:inline-block; padding:3px 10px; border-radius:20px; font-size:12px; font-weight:500; background:#EEF3F8; color:#0A66C2; border:1px solid #BFDBFE; margin:3px; }
        .ca-social-row { display:flex; align-items:center; gap:10px; padding:8px 10px; border-radius:8px; border:1px solid #E2E8F0; background:#fff; text-decoration:none; margin-bottom:8px; transition:border-color .15s, box-shadow .15s; }
        .ca-social-row:hover { border-color:#94A3B8; box-shadow:0 1px 4px rgba(0,0,0,.06); }
        .ca-resume-box { display:flex; align-items:center; justify-content:space-between; gap:16px; padding:14px; border:1.5px dashed #CBD5E1; border-radius:10px; background:#F8FAFC; flex-wrap:wrap; }
      `}</style>

      <div className="ca-prof">
        {/* HERO */}
        <Card style={{ marginBottom:16, overflow:'hidden' }}>
          <div style={{ height:110, background:'linear-gradient(135deg,#0A66C2 0%,#1e3a8a 100%)', position:'relative' }}>
            <div style={{ position:'absolute', right:-30, top:-30, width:200, height:200, borderRadius:'50%', background:'rgba(255,255,255,.05)' }} />
          </div>
          <div style={{ padding:'0 20px 20px' }}>
            <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:10, marginTop:-44, marginBottom:14 }}>
              <div ref={avatarMenuRef} style={{ position:'relative' }}>
                <div style={{ width:86, height:86, borderRadius:'50%', border:'3px solid #fff', background: avatarUrl ? 'transparent' : 'linear-gradient(135deg,#0A66C2,#1e3a8a)', overflow:'hidden', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 2px 10px rgba(0,0,0,.15)', flexShrink:0 }}>
                  {avatarBusy ? <Spinner size={28} color="#0A66C2" /> : avatarUrl ? <img src={avatarUrl} alt="avatar" style={{ width:'100%', height:'100%', objectFit:'cover' }} /> : <span style={{ fontSize:26, fontWeight:800, color:'#fff' }}>{initials}</span>}
                </div>
                <button onClick={()=>setShowAvatarMenu(v=>!v)} title="Change photo"
                  style={{ position:'absolute', bottom:2, right:2, width:24, height:24, borderRadius:'50%', background:'#0A66C2', border:'2px solid #fff', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 1px 4px rgba(0,0,0,.2)' }}>
                  <svg width="11" height="11" fill="none" stroke="#fff" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </button>
                {showAvatarMenu && (
                  <div style={{ position:'absolute', top:'calc(100% + 8px)', left:0, background:'#fff', border:'1px solid #E2E8F0', borderRadius:10, boxShadow:'0 8px 24px rgba(0,0,0,.12)', zIndex:200, minWidth:178, overflow:'hidden', animation:'ca-fade .15s ease' }}>
                    <label className="ca-avatar-menu-item" style={{ cursor:'pointer' }}>
                      <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                      {profile?.avatar ? 'Change photo' : 'Upload photo'}
                      <input type="file" accept="image/jpeg,image/png,image/webp" ref={avatarInputRef} style={{ display:'none' }} onChange={handleAvatarUpload} disabled={avatarBusy} />
                    </label>
                    {profile?.avatar && <>
                      <div style={{ height:1, background:'#F1F5F9' }} />
                      <button className="ca-avatar-menu-item" onClick={handleAvatarDelete} style={{ color:'#DC2626' }}>
                        <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        Remove photo
                      </button>
                    </>}
                  </div>
                )}
              </div>
              <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                {editing ? (
                  <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                    <button type="button" onClick={()=>{ setEditing(false); syncForm(profile); }}
                      style={{ background:'#fff', color:'#444', border:'1.5px solid #D1D5DB', padding:'7px 18px', borderRadius:20, fontSize:13, fontWeight:600, cursor:'pointer' }}>Cancel</button>
                    <button type="button" onClick={handleSave} disabled={saving}
                      style={{ background:'#0A66C2', color:'#fff', border:'none', padding:'7px 18px', borderRadius:20, fontSize:13, fontWeight:600, cursor:saving?'not-allowed':'pointer', opacity:saving?.7:1, display:'flex', alignItems:'center', gap:6 }}>
                      {saving && <Spinner size={13} />} Save changes
                    </button>
                  </div>
                ) : (
                  <button type="button" onClick={()=>setEditing(true)}
                    style={{ background:'#fff', color:'#0A66C2', border:'1.5px solid #0A66C2', padding:'7px 18px', borderRadius:20, fontSize:13, fontWeight:600, cursor:'pointer', display:'inline-flex', alignItems:'center', gap:6 }}>
                    <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                    Edit profile
                  </button>
                )}
              </div>
            </div>

            {editing ? (
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:12 }}>
                <Field label="Full name"><Input name="name" value={form.name} onChange={hc} /></Field>
                <Field label="Headline"><Input name="headline" value={form.headline} onChange={hc} placeholder="e.g. React Developer" /></Field>
                <Field label="Location"><Input name="location" value={form.location} onChange={hc} placeholder="City, Country" /></Field>
                <Field label="Phone"><Input name="phone" value={form.phone} onChange={hc} placeholder="+91 99999 99999" /></Field>
              </div>
            ) : (
              <div>
                <h1 style={{ fontSize:20, fontWeight:700, color:'#0F172A', margin:'0 0 2px' }}>{profile?.name}</h1>
                {profile?.headline && <p style={{ fontSize:14, color:'#475569', margin:'0 0 8px' }}>{profile.headline}</p>}
                <div style={{ display:'flex', flexWrap:'wrap', gap:'5px 14px' }}>
                  {profile?.location && (
                    <span style={{ fontSize:13, color:'#64748B', display:'flex', alignItems:'center', gap:4 }}>
                      <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                      {profile.location}
                    </span>
                  )}
                  {profile?.phone && (
                    <span style={{ fontSize:13, color:'#64748B', display:'flex', alignItems:'center', gap:4 }}>
                      <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                      {profile.phone}
                    </span>
                  )}
                  <span style={{ fontSize:11, fontWeight:700, padding:'2px 9px', borderRadius:20, background:'#EEF3F8', color:'#0A66C2', textTransform:'capitalize' }}>{profile?.role}</span>
                </div>
              </div>
            )}
          </div>
        </Card>

        <div className="ca-grid">
          {/* LEFT */}
          <div>
            {/* Resume */}
            <Card style={{ marginBottom:16 }}>
              <CardHeader title="Resume / CV" />
              <div style={{ padding:'14px 16px' }}>
                <div className="ca-resume-box">
                  <div style={{ display:'flex', alignItems:'center', gap:12, flex:1, minWidth:0 }}>
                    <div style={{ width:42, height:42, flexShrink:0, borderRadius:8, background: resumeUrl ? '#FEE2E2' : '#F1F5F9', border:`1px solid ${resumeUrl ? '#FECACA' : '#E2E8F0'}`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <svg width="22" height="22" fill={resumeUrl ? '#DC2626' : '#94A3B8'} viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"/></svg>
                    </div>
                    <div style={{ minWidth:0 }}>
                      {resumeUrl ? (
                        <>
                          <p style={{ margin:0, fontSize:13, fontWeight:600, color:'#0F172A', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{resumeName}</p>
                          <p style={{ margin:'3px 0 0', fontSize:12, color:'#16A34A', fontWeight:600, display:'flex', alignItems:'center', gap:5 }}><span style={{ width:7, height:7, borderRadius:'50%', background:'#16A34A', display:'inline-block' }} /> Active</p>
                        </>
                      ) : (
                        <>
                          <p style={{ margin:0, fontSize:13, fontWeight:600, color:'#334155' }}>No Resume Found</p>
                          <p style={{ margin:'2px 0 0', fontSize:12, color:'#94A3B8' }}>Upload a PDF · Max 10 MB</p>
                        </>
                      )}
                    </div>
                  </div>
                  <div style={{ display:'flex', gap:8, alignItems:'center', flexWrap:'wrap' }}>
                    {resumeUrl && (
                      <>
                        <a href={resumeUrl} target="_blank" rel="noreferrer"
                          style={{ display:'inline-flex', alignItems:'center', gap:5, padding:'6px 14px', fontSize:12, fontWeight:600, borderRadius:20, border:'1px solid #CBD5E1', background:'#fff', color:'#334155', textDecoration:'none' }}>
                          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                          View
                        </a>
                        <button onClick={handleResumeDelete} disabled={resumeBusy}
                          style={{ display:'inline-flex', alignItems:'center', gap:5, padding:'6px 12px', fontSize:12, fontWeight:600, borderRadius:20, background:'#FFF5F5', color:'#DC2626', border:'1.5px solid #FECACA', cursor:'pointer' }}>
                          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                      </>
                    )}
                    <label style={{ display:'inline-flex', alignItems:'center', gap:6, padding:'6px 14px', fontSize:12, fontWeight:600, borderRadius:20, background: resumeUrl ? '#EEF3F8' : '#0A66C2', color: resumeUrl ? '#0A66C2' : '#fff', cursor: resumeBusy ? 'not-allowed' : 'pointer', opacity: resumeBusy ? .65 : 1 }}>
                      {resumeBusy ? <Spinner size={12} color={resumeUrl?'#0A66C2':'#fff'} /> : (
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                      )}
                      {resumeBusy ? 'Uploading…' : resumeUrl ? 'Replace' : 'Upload CV'}
                      <input type="file" accept="application/pdf" ref={resumeInputRef} style={{ display:'none' }} onChange={handleResumeUpload} disabled={resumeBusy} />
                    </label>
                  </div>
                </div>
              </div>
            </Card>

            {/* About */}
            <Card style={{ marginBottom:16 }}>
              <CardHeader title="About" onEdit={()=>setEditing(true)} editing={editing} />
              <div style={{ padding:'14px 16px' }}>
                {editing
                  ? <Textarea name="bio" value={form.bio} onChange={hc} rows={4} placeholder="Write a short professional summary…" />
                  : <p style={{ margin:0, fontSize:13, color: profile?.bio ? '#334155' : '#94A3B8', lineHeight:1.65, fontStyle: profile?.bio ? 'normal' : 'italic' }}>{profile?.bio || 'No summary yet. Click "Edit profile" to add one.'}</p>}
              </div>
            </Card>

            {/* Skills & Experience */}
            <Card style={{ marginBottom:16 }}>
              <CardHeader title="Skills & Experience" onEdit={()=>setEditing(true)} editing={editing} />
              <div style={{ padding:'14px 16px' }}>
                {editing ? (
                  <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                    <Field label="Skills (comma separated)"><Input name="skills" value={form.skills} onChange={hc} placeholder="React, Node.js, Python…" /></Field>
                    <Field label="Years of experience"><Input type="number" name="experience" min="0" value={form.experience} onChange={hc} style={{ width:110 }} /></Field>
                  </div>
                ) : (
                  <>
                    {profile?.skills?.length > 0
                      ? <div style={{ marginBottom: profile?.experience > 0 ? 12 : 0 }}>{profile.skills.map(s=><span key={s} className="ca-skill-tag">{s}</span>)}</div>
                      : <p style={{ margin:'0 0 8px', fontSize:13, color:'#94A3B8', fontStyle:'italic' }}>No skills listed yet.</p>}
                    {profile?.experience > 0 && <p style={{ margin:0, fontSize:13, color:'#475569' }}><strong style={{ color:'#0F172A' }}>{profile.experience}</strong> year{profile.experience!==1?'s':''} of experience</p>}
                  </>
                )}
              </div>
            </Card>
          </div>

          {/* RIGHT SIDEBAR */}
          <div>
            {/* Social Links */}
            <Card style={{ marginBottom:16 }}>
              <CardHeader title="Social Links" onEdit={()=>setEditing(true)} editing={editing} />
              <div style={{ padding:'14px 16px' }}>
                {editing ? (
                  <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                    {SOCIAL.map(s=>(
                      <Field key={s.key} label={s.label}><Input name={s.key} value={form[s.key]} onChange={hc} placeholder={`${s.label.toLowerCase()}.com/…`} /></Field>
                    ))}
                  </div>
                ) : (
                  <>
                    {SOCIAL.map(s=>{
                      const url = profile?.socialLinks?.[s.key];
                      const href = url ? (url.startsWith('http') ? url : `https://${url}`) : null;
                      return (
                        <a key={s.key} href={href||'#'} target={href?'_blank':'_self'} rel="noreferrer" className="ca-social-row"
                          style={{ opacity: url?1:.55, cursor: url?'pointer':'default', pointerEvents: url?'auto':'none' }}>
                          <div style={{ width:32, height:32, borderRadius:7, background:s.bg, color:s.color, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>{s.icon}</div>
                          <div style={{ minWidth:0 }}>
                            <p style={{ margin:0, fontSize:13, fontWeight:600, color:'#0F172A' }}>{s.label}</p>
                            <p style={{ margin:0, fontSize:11, color: url?'#0A66C2':'#94A3B8', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{url ? url.replace(/^https?:\/\//,'') : 'Not added yet'}</p>
                          </div>
                        </a>
                      );
                    })}
                  </>
                )}
              </div>
            </Card>

            {/* Account */}
            <Card>
              <CardHeader title="Account" />
              <div style={{ padding:'14px 16px', display:'flex', flexDirection:'column', gap:10 }}>
                {[
                  { label:'Email', value: profile?.email, icon: <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg> },
                  { label:'Role',  value: profile?.role,  icon: <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg> },
                ].map(row=>(
                  <div key={row.label} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 10px', borderRadius:8, background:'#F8FAFC', border:'1px solid #F1F5F9' }}>
                    <div style={{ width:30, height:30, borderRadius:6, background:'#EEF3F8', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, color:'#0A66C2' }}>
                      {row.icon}
                    </div>
                    <div style={{ minWidth:0 }}>
                      <p style={{ margin:0, fontSize:10, fontWeight:700, color:'#94A3B8', textTransform:'uppercase', letterSpacing:'.06em' }}>{row.label}</p>
                      <p style={{ margin:0, fontSize:12, fontWeight:600, color:'#0F172A', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', textTransform:'capitalize' }}>{row.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ════════════════════════════════════════════════════════════
   ROOT PROFILE — routes by role
   ════════════════════════════════════════════════════════════ */
const Profile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/users/me');
        setProfile(data);
      } catch { toast.error('Could not load profile.'); }
      finally { setLoading(false); }
    })();
  }, []);

  if (loading) return (
    <div style={{ minHeight:'80vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#F1F5F9' }}>
      <div style={{ width:36, height:36, borderRadius:'50%', border:'3px solid #0A66C2', borderTopColor:'transparent', animation:'ca-spin .7s linear infinite' }} />
      <style>{`@keyframes ca-spin { to { transform:rotate(360deg); } }`}</style>
    </div>
  );

  if (!profile) return (
    <div style={{ minHeight:'80vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#F1F5F9' }}>
      <p style={{ color:'#64748B' }}>Failed to load profile.</p>
    </div>
  );

  if (profile.role === 'recruiter') {
    return <RecruiterProfile profile={profile} setProfile={setProfile} updateUser={updateUser} />;
  }

  return <JobseekerProfile profile={profile} setProfile={setProfile} updateUser={updateUser} />;
};

export default Profile;