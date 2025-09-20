import BlogCard from "./components/BlogCard"

type PageProps = {
  params: {
    id: string
    title: string
  }
}

export default function Page({ params }: PageProps) {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">
        Blog ID: {params.id} - {params.title}
      </h1>

      <BlogCard
        title={params.title}
        description={`Ini adalah konten blog dengan ID ${params.id}`}
      />
    </div>
  )
}
