'use client';

import React, { useEffect, useState } from 'react';
import {
  X,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  BadgeCheck,
  ExternalLink,
} from 'lucide-react';
import type { AkobirLang } from '@/context/AkobirLangContext';
import { OWNER } from '@/data/akobirPortfolio';

const WEBCRAFTIX_IG = 'https://www.instagram.com/webcraftix/';

export interface InstaComment {
  user: string;
  text: string;
  time: string;
}

export interface InstaPostItem {
  id: string;
  image: string;
  location: string;
  likes: number;
  comments: InstaComment[];
  caption: Record<AkobirLang, string>;
  hashtags: string;
  timeAgo: string;
  isReel?: boolean;
  views?: string;
}

export function InstaPostModal({
  post,
  lang,
  liked,
  saved,
  onToggleLike,
  onToggleSave,
  onClose,
}: {
  post: InstaPostItem | null;
  lang: AkobirLang;
  liked: boolean;
  saved: boolean;
  onToggleLike: (id: string) => void;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}) {
  const [commentInput, setCommentInput] = useState('');
  const [localComments, setLocalComments] = useState<InstaComment[]>([]);
  const [heartPop, setHeartPop] = useState(false);

  useEffect(() => {
    setLocalComments(post?.comments ?? []);
    setCommentInput('');
  }, [post?.id]);

  useEffect(() => {
    if (!post) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [post, onClose]);

  if (!post) return null;

  const handleDoubleTap = () => {
    if (!liked) onToggleLike(post.id);
    setHeartPop(true);
    window.setTimeout(() => setHeartPop(false), 700);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentInput.trim();
    if (!trimmed) return;
    setLocalComments((prev) => [
      ...prev,
      { user: 'visitor', text: trimmed, time: 'now' },
    ]);
    setCommentInput('');
  };

  const displayLikes = post.likes + (liked ? 1 : 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Instagram Post"
      className="fixed inset-0 z-[150] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
    >
      <div onClick={onClose} className="absolute inset-0" />

      <button
        type="button"
        onClick={onClose}
        aria-label="Close post"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-white/15 cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Authentic Instagram Split Modal */}
      <div className="relative z-10 w-full max-w-5xl max-h-[90vh] rounded-xl overflow-hidden bg-black border border-[#262626] grid grid-cols-1 md:grid-cols-[1.25fr_1fr] shadow-[0_30px_100px_rgba(0,0,0,0.85)]">
        {/* Left: Media with Double-Tap Heart */}
        <div
          onDoubleClick={handleDoubleTap}
          className="relative bg-black flex items-center justify-center min-h-[280px] sm:min-h-[420px] max-h-[55vh] md:max-h-[88vh] select-none cursor-pointer"
        >
          <img
            src={post.image}
            alt={post.caption[lang] ?? post.caption.en}
            className="w-full h-full object-contain max-h-[55vh] md:max-h-[88vh]"
          />
          {heartPop && (
            <Heart className="absolute w-24 h-24 text-white fill-white drop-shadow-[0_0_24px_rgba(0,0,0,0.6)] animate-ping pointer-events-none" />
          )}
        </div>

        {/* Right: Instagram Post Details & Comments */}
        <div className="flex flex-col justify-between bg-[#000000] border-t md:border-t-0 md:border-l border-[#262626] max-h-[40vh] md:max-h-[88vh]">
          {/* Post Header */}
          <div className="px-4 py-3 border-b border-[#262626] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-[2px] rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]">
                <img
                  src={OWNER.avatarUrl}
                  alt="webcraftix"
                  className="w-8 h-8 rounded-full object-cover border-2 border-black"
                />
              </div>
              <div>
                <div className="flex items-center gap-1 text-xs font-semibold text-white">
                  <span>webcraftix</span>
                  <BadgeCheck className="w-3.5 h-3.5 text-[#0095F6] fill-[#0095F6] stroke-black" />
                </div>
                <p className="text-[11px] text-[#A8A8A8]">{post.location}</p>
              </div>
            </div>

            <a
              href={WEBCRAFTIX_IG}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#0095F6] hover:text-white inline-flex items-center gap-1 transition-colors"
            >
              <span>Instagram</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Caption + Comments Scroll Area */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3.5 text-xs">
            <div className="flex gap-3">
              <img
                src={OWNER.avatarUrl}
                alt="webcraftix"
                className="w-7 h-7 rounded-full object-cover shrink-0 mt-0.5"
              />
              <div>
                <p className="text-white/95 leading-relaxed">
                  <span className="font-semibold mr-1.5">webcraftix</span>
                  {post.caption[lang] ?? post.caption.en}
                </p>
                <p className="text-[#E0F1FF] mt-1">{post.hashtags}</p>
                <p className="text-[10px] text-[#A8A8A8] mt-1.5 uppercase">{post.timeAgo}</p>
              </div>
            </div>

            {localComments.map((cm, idx) => (
              <div key={idx} className="flex gap-3 items-start">
                <div className="w-7 h-7 rounded-full bg-[#262626] text-[10px] font-bold text-white/80 flex items-center justify-center shrink-0 uppercase">
                  {cm.user.slice(0, 2)}
                </div>
                <div className="flex-1">
                  <p className="text-white/90 leading-snug">
                    <span className="font-semibold mr-1.5">{cm.user}</span>
                    {cm.text}
                  </p>
                  <span className="text-[10px] text-[#A8A8A8]">{cm.time}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Action Bar + Comment Input */}
          <div className="border-t border-[#262626]">
            <div className="px-4 pt-3 pb-2 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onToggleLike(post.id)}
                  aria-label="Like"
                  className="cursor-pointer transition-transform active:scale-125"
                >
                  <Heart
                    className={`w-6 h-6 ${
                      liked ? 'text-[#FF3040] fill-[#FF3040]' : 'text-white hover:text-[#A8A8A8]'
                    }`}
                  />
                </button>
                <MessageCircle className="w-6 h-6 text-white hover:text-[#A8A8A8]" />
                <a
                  href={WEBCRAFTIX_IG}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share"
                >
                  <Send className="w-6 h-6 text-white hover:text-[#A8A8A8]" />
                </a>
              </div>
              <button
                type="button"
                onClick={() => onToggleSave(post.id)}
                aria-label="Save"
                className="cursor-pointer"
              >
                <Bookmark
                  className={`w-6 h-6 ${
                    saved ? 'text-white fill-white' : 'text-white hover:text-[#A8A8A8]'
                  }`}
                />
              </button>
            </div>

            <div className="px-4 pb-2 text-xs font-semibold text-white">
              {displayLikes.toLocaleString()} likes
            </div>

            <form
              onSubmit={handleAddComment}
              className="px-4 py-2.5 border-t border-[#262626] flex items-center gap-2"
            >
              <input
                type="text"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 bg-transparent text-xs text-white placeholder-[#A8A8A8] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!commentInput.trim()}
                className="text-xs font-semibold text-[#0095F6] disabled:opacity-40 cursor-pointer"
              >
                Post
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
