import { motion, AnimatePresence } from "framer-motion";
import React, { memo, useState, useMemo } from "react";
import { useMemorial, SCRIPT_URL } from "../context/MemorialContext";
import { Send, MessageSquare, User, Trash2, Heart } from "lucide-react";

const TributeCard = ({ tribute, userUUID, onDelete }) => {
  const isOwner = tribute.uuid === userUUID;
  const date = tribute.ts || tribute.date ? new Date(tribute.ts || tribute.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }) : 'Shared';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group relative p-6 rounded-3xl bg-card/30 backdrop-blur-md border border-border/50 hover:border-primary/30 transition-all shadow-sm flex flex-col h-full"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-foreground leading-tight">{tribute.name || 'Anonymous'}</h4>
            <p className="text-xs font-semibold text-primary uppercase tracking-widest">{tribute.relation || 'Friend'}</p>
          </div>
        </div>
        {isOwner && (
          <button
            onClick={() => onDelete(tribute.id)}
            className="p-2 rounded-full hover:bg-red-500/10 text-muted-foreground hover:text-red-500 transition-colors"
            title="Delete tribute"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <p className="text-muted-foreground leading-relaxed flex-grow italic">
        "{tribute.message}"
      </p>

      <div className="mt-6 pt-4 border-t border-border/30 flex items-center justify-between text-[10px] font-bold uppercase tracking-tighter text-muted-foreground/60">
        <span>{date}</span>
        <Heart className="w-3 h-3 text-primary/40 group-hover:text-primary transition-colors" />
      </div>
    </motion.div>
  );
};

export default memo(function Contact() {
  const { data, loading, fetchData, userUUID } = useMemorial();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', relation: '', message: '' });

  const sortedTributes = useMemo(() => {
    return [...(data.tributes || [])].sort((a, b) => (b.ts || 0) - (a.ts || 0));
  }, [data.tributes]);

  const familyTributes = data.familyTributes || [];

  const handleSumbit = async (e) => {
    e.preventDefault();
    if (!form.message) return alert('Please write a message.');

    setIsSubmitting(true);
    try {
      const params = new URLSearchParams();
      params.append('action', 'add_tribute');
      params.append('name', form.name || 'Anonymous');
      params.append('relation', form.relation || 'Friend');
      params.append('message', form.message);
      params.append('uuid', userUUID);
      params.append('id', Date.now().toString());
      params.append('date', new Date().toLocaleDateString());

      const res = await fetch(SCRIPT_URL, { method: 'POST', body: params });
      const result = await res.json();

      if (result.success) {
        setForm({ name: '', relation: '', message: '' });
        await fetchData();
        alert('Tribute shared successfully!');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to share tribute. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete your tribute?')) return;
    try {
      const params = new URLSearchParams();
      params.append('action', 'delete_tribute');
      params.append('deleteId', id);
      params.append('uuid', userUUID);
      await fetch(SCRIPT_URL, { method: 'POST', body: params });
      await fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="min-h-[80vh] flex items-center justify-center text-muted-foreground">Loading tributes...</div>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full flex flex-col items-center pb-20 pt-10"
    >
      <div className="w-full max-w-6xl px-4">
        <div className="mb-12 text-center opacity-60">
          <p className="text-muted-foreground text-lg italic max-w-2xl mx-auto">
            Share your thoughts, memories, and prayers for Harison Kibuu Muchiri.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Submission Form */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 p-8 rounded-3xl bg-card/50 backdrop-blur-md border border-border/50 shadow-xl">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <MessageSquare className="w-6 h-6 text-primary" />
                Leave a Tribute
              </h3>
              <form onSubmit={handleSumbit} className="space-y-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-muted-foreground mb-2">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full px-5 py-3 rounded-2xl bg-muted/50 border border-border focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-muted-foreground mb-2">Relationship</label>
                  <input
                    type="text"
                    placeholder="Family Friend"
                    value={form.relation}
                    onChange={e => setForm({ ...form, relation: e.target.value })}
                    className="w-full px-5 py-3 rounded-2xl bg-muted/50 border border-border focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-muted-foreground mb-2">Message</label>
                  <textarea
                    rows="5"
                    placeholder="Share a memory..."
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full px-5 py-3 rounded-2xl bg-muted/50 border border-border focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                  />
                </div>
                <button
                  disabled={isSubmitting}
                  className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-lg hover:shadow-primary/20 disabled:opacity-50"
                >
                  {isSubmitting ? 'Sharing...' : (
                    <>
                      <Send className="w-5 h-5" />
                      Post Tribute
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Tributes Grid */}
          <div className="lg:col-span-7 space-y-8">
            {/* Family Tributes Section */}
            {familyTributes.length > 0 && (
              <div className="space-y-4">
                <h4 className="text-sm font-black uppercase tracking-[0.3em] text-primary/60 border-b border-border/50 pb-2">Family Messages</h4>
                <div className="grid grid-cols-1 gap-4">
                  {familyTributes.map((t, idx) => (
                    <TributeCard
                      key={`family-${idx}`}
                      tribute={t}
                      userUUID={null} // Don't allow deletion of family tributes here
                      onDelete={() => { }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* General Tributes Section */}
            <div className="space-y-4">
              <h4 className="text-sm font-black uppercase tracking-[0.3em] text-primary/60 border-b border-border/50 pb-2">Friends & Relatives</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-6">
                <AnimatePresence mode="popLayout">
                  {sortedTributes.map(t => (
                    <TributeCard
                      key={t.id}
                      tribute={t}
                      userUUID={userUUID}
                      onDelete={handleDelete}
                    />
                  ))}
                </AnimatePresence>

                {sortedTributes.length === 0 && (
                  <div className="text-center py-20 text-muted-foreground">
                    No tributes posted yet. Be the first to share.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
});
