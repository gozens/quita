import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, MessageCircle, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { mockArticles, mockPersonalities } from "@/lib/mock-data"

export function FeaturedContent() {
  const featuredArticles = mockArticles.slice(0, 3)
  const featuredPersonalities = mockPersonalities.slice(0, 2)

  return (
    <section className="py-16 sm:py-24">
      <div className="container px-4 sm:px-6 lg:px-8">
        {/* Featured Articles */}
        <div className="mb-16">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Articles à la une</h2>
              <p className="mt-2 text-lg text-muted-foreground">Découvrez les dernières histoires de nos territoires</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/articles">
                Voir tous les articles
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredArticles.map((article) => (
              <Card key={article.id} className="group overflow-hidden transition-all hover:shadow-lg">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={article.imageUrl || "/placeholder.svg"}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <time>
                      {new Date(article.publishedAt).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </time>
                  </div>
                  <CardTitle className="line-clamp-2 text-xl">
                    <Link href={`/articles/${article.slug}`} className="hover:text-primary transition-colors">
                      {article.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="mb-4 line-clamp-3 text-muted-foreground">{article.content}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Heart className="h-4 w-4" />
                        <span>{article.likesCount}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="h-4 w-4" />
                        <span>{article.commentsCount}</span>
                      </div>
                    </div>
                    <Button asChild variant="ghost" size="sm">
                      <Link href={`/articles/${article.slug}`}>Lire la suite</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Featured Personalities */}
        <div>
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Personnalités emblématiques
              </h2>
              <p className="mt-2 text-lg text-muted-foreground">Rencontrez les figures qui ont marqué l'histoire</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/personalities">
                Toutes les personnalités
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {featuredPersonalities.map((personality) => (
              <Card key={personality.id} className="group overflow-hidden transition-all hover:shadow-lg">
                <div className="flex">
                  <div className="relative h-32 w-32 flex-shrink-0 overflow-hidden">
                    <Image
                      src={personality.imageUrl || "/placeholder.svg?height=128&width=128"}
                      alt={`${personality.firstName} ${personality.lastName}`}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 p-6">
                    <div className="mb-2">
                      <Badge variant="secondary" className="mb-2">
                        {personality.type}
                      </Badge>
                      <h3 className="text-xl font-semibold">
                        {personality.firstName} {personality.lastName}
                      </h3>
                      {personality.nickname && (
                        <p className="text-sm text-muted-foreground">"{personality.nickname}"</p>
                      )}
                    </div>
                    <p className="line-clamp-3 text-sm text-muted-foreground">{personality.biography}</p>
                    <Button asChild variant="ghost" size="sm" className="mt-3 p-0">
                      <Link href={`/personalities/${personality.id}`}>En savoir plus →</Link>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
