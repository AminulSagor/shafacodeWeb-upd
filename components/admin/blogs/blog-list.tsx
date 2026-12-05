'use client';

import Link from 'next/link';
import { ExternalLink, ImageIcon, Pencil, Star } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import ConfirmDelete from '@/components/admin/shared/confirm-delete';
import StatusBadge from '@/components/admin/shared/status-badge';
import { formatDate } from '@/components/admin/shared/form-utils';
import { deleteBlog } from '@/actions/blogs/delete-blog';
import type { AdminBlog } from '@/app/(admin)/_lib/queries';
import { blogCategories } from './schema';

const categoryLabel = (value: string) =>
  blogCategories.find((c) => c.value === value)?.label ?? value;

export default function BlogList({ blogs }: { blogs: AdminBlog[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead className="pl-5">Image</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Author</TableHead>
            <TableHead>Published</TableHead>
            <TableHead className="pr-5 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {blogs.map((blog) => (
            <TableRow key={blog.id}>
              <TableCell className="pl-5">
                {blog.coverImage ? (
                  // eslint-disable-next-line @next/next/no-img-element -- small admin thumbnail
                  <img
                    src={blog.coverImage}
                    alt=""
                    className="size-10 rounded-md border border-slate-200 object-cover"
                  />
                ) : (
                  <span className="grid size-10 place-items-center rounded-md border border-slate-200 bg-slate-50">
                    <ImageIcon className="size-4 text-slate-300" aria-hidden />
                  </span>
                )}
              </TableCell>
              <TableCell className="max-w-96 whitespace-normal">
                <Link
                  href={`/admin/blogs/${blog.id}/edit`}
                  className="font-medium text-slate-900 hover:underline"
                >
                  {blog.title || 'Untitled post'}
                </Link>
                {blog.isFeatured && (
                  <StatusBadge tone="amber" className="ml-2 gap-1">
                    <Star className="size-3" aria-hidden />
                    Featured
                  </StatusBadge>
                )}
                <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">{blog.excerpt}</p>
              </TableCell>
              <TableCell>
                {blog.category ? (
                  <StatusBadge>{categoryLabel(blog.category)}</StatusBadge>
                ) : (
                  <span className="text-slate-400">None</span>
                )}
              </TableCell>
              <TableCell className="text-slate-600">{blog.author || 'ShafaCode Team'}</TableCell>
              <TableCell className="text-slate-600">
                {formatDate(blog.createdAt || blog.updatedAt) || 'No date'}
              </TableCell>
              <TableCell className="pr-5">
                <div className="flex justify-end gap-1">
                  {blog.slug && (
                    <Button asChild variant="ghost" size="icon-sm" title="View on site">
                      <Link
                        href={`/blogs/${blog.slug}`}
                        target="_blank"
                        rel="noopener"
                        aria-label={`View ${blog.title} on the site`}
                      >
                        <ExternalLink aria-hidden />
                      </Link>
                    </Button>
                  )}
                  <Button asChild variant="ghost" size="icon-sm" title="Edit">
                    <Link href={`/admin/blogs/${blog.id}/edit`} aria-label={`Edit ${blog.title}`}>
                      <Pencil aria-hidden />
                    </Link>
                  </Button>
                  <ConfirmDelete
                    noun="post"
                    name={blog.title}
                    onConfirm={() => deleteBlog(blog.id)}
                  />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
