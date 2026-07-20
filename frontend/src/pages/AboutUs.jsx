import React, { useState, useEffect } from 'react';
import { Star, Send, ShieldAlert, Award, MessageCircle, AlertCircle } from 'lucide-react';

export default function AboutUs({ lang, translations, user }) {
  const t = translations[lang].aboutUs;

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comments, setComments] = useState('');
  const [feedbackLogs, setFeedbackLogs] = useState([]);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Fetch feedback history
  const fetchFeedback = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/feedback');
      if (res.ok) {
        const data = await res.json();
        setFeedbackLogs(data);
      }
    } catch (err) {
      console.error('Error fetching feedback:', err);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  // Handle Feedback Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comments.trim()) return;

    setSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      const res = await fetch('http://localhost:5000/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user ? user.id : null,
          rating,
          comments
        })
      });

      if (!res.ok) throw new Error('Feedback submission failed');

      setSuccess(true);
      setComments('');
      setRating(5);
      fetchFeedback(); // Refresh feed
    } catch (err) {
      setError(t.errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
          {t.title}
        </h1>
        <p className="text-slate-650 text-sm sm:text-base">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Project Details */}
        <div className="space-y-8">
          {/* Vision card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center space-x-2.5">
              <Award className="h-6 w-6 text-amber-500" />
              <span>{t.visionTitle}</span>
            </h2>
            <p className="text-slate-650 text-sm leading-relaxed whitespace-pre-line">
              {t.visionDesc}
            </p>
          </div>

          {/* Social Impact Box */}
          <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white rounded-xl p-6 shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 opacity-10">
              <ShieldAlert className="h-40 w-40" />
            </div>
            <div className="relative z-10 space-y-3">
              <h3 className="font-bold text-base sm:text-lg">Empowering India's Underserved</h3>
              <p className="text-xs sm:text-sm text-indigo-200 leading-relaxed">
                By offering simple legal awareness in multiple Indian scripts and integrated Web Speech features (read aloud + voice dictate), we attempt to democratize basic legal protection for tribal pockets, daily-wage laborers, and women confronting gender issues.
              </p>
            </div>
          </div>
        </div>

        {/* Feedback Section */}
        <div className="space-y-8">
          {/* Feedback Form */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center space-x-2.5">
              <MessageCircle className="h-6 w-6 text-indigo-900" />
              <span>{t.feedbackTitle}</span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Rating Selector */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  {t.ratingLabel}
                </label>
                <div className="flex space-x-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 rounded transition-colors active-scale cursor-pointer"
                    >
                      <Star
                        className={`h-7 w-7 ${
                          (hoverRating || rating) >= star
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Comments Textarea */}
              <div>
                <label className="block text-sm font-semibold text-slate-750 mb-1">
                  {t.commentsLabel}
                </label>
                <textarea
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  rows="4"
                  required
                  placeholder="Share your thoughts on accessibility, translations, or assistant answers..."
                  className="block w-full border border-slate-300 rounded-xl bg-white shadow-inner focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm text-slate-800 p-3"
                ></textarea>
              </div>

              {/* Notification messages */}
              {success && (
                <div className="bg-emerald-50 border border-emerald-250 text-emerald-800 text-xs sm:text-sm p-3 rounded-lg flex items-center space-x-2">
                  <span>✓</span>
                  <span>{t.successMsg}</span>
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm p-3 rounded-lg flex items-center space-x-2">
                  <AlertCircle className="h-4.5 w-4.5 text-red-600" />
                  <span>{error}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting || !comments.trim()}
                className="w-full bg-indigo-900 hover:bg-indigo-800 disabled:bg-slate-200 text-white disabled:text-slate-400 font-bold py-3 rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>{t.submitBtn}</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Feedback Feed logs */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wider">{t.feedbacksListTitle}</h3>
            
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {feedbackLogs.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-4">No reviews yet. Be the first to leave one!</p>
              ) : (
                feedbackLogs.map((log) => (
                  <div 
                    key={log._id} 
                    className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs text-xs sm:text-sm space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-0.5 text-amber-450">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-3.5 w-3.5 ${i < log.rating ? 'fill-current' : 'text-slate-200'}`} 
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-slate-400">
                        {new Date(log.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-slate-650 italic leading-relaxed">
                      "{log.comments}"
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
