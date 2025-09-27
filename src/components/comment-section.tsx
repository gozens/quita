"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, Send } from "lucide-react"
import type { Comment } from "@/lib/mock-data"

interface CommentSectionProps {
  articleId: string
  comments: Comment[]
}

export function CommentSection({ articleId, comments }: CommentSectionProps) {
  const [newComment, setNewComment] = useState("")
  const [pseudo, setPseudo] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim() || !pseudo.trim()) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Reset form
    setNewComment("")
    setPseudo("")
    setIsSubmitting(false)

    // In a real app, you would add the comment to the list
    console.log("New comment:", { articleId, pseudo, content: newComment })
  }

  return (
    <section>
      <div className="flex items-center gap-2 mb-6">
        <MessageCircle className="h-5 w-5 text-primary" />
        <h2 className="text-2xl font-bold">Commentaires ({comments.length})</h2>
      </div>

      {/* Comment form */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4">Laisser un commentaire</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Input
                placeholder="Votre pseudo"
                value={pseudo}
                onChange={(e) => setPseudo(e.target.value)}
                required
                className="max-w-sm"
              />
            </div>
            <div>
              <Textarea
                placeholder="Votre commentaire..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                required
                rows={4}
                className="resize-none"
              />
            </div>
            <Button type="submit" disabled={isSubmitting || !newComment.trim() || !pseudo.trim()}>
              {isSubmitting ? (
                "Publication..."
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Publier le commentaire
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Comments list */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Aucun commentaire pour le moment.</p>
            <p className="text-sm">Soyez le premier à partager votre avis !</p>
          </div>
        ) : (
          comments.map((comment) => (
            <Card key={comment.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="font-medium text-primary">{comment.pseudo}</div>
                  <time className="text-sm text-muted-foreground">
                    {new Date(comment.createdAt).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </time>
                </div>
                <p className="text-foreground leading-relaxed">{comment.content}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </section>
  )
}
