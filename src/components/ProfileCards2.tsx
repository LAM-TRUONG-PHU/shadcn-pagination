import { useState, useMemo } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { Mail, MapPin, Phone, Globe } from 'lucide-react'

// Sample profile data
const baseProfilesData = [
  {
    id: 1,
    name: "Alice Johnson",
    role: "Frontend Developer",
    company: "TechCorp",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    email: "alice@techcorp.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    website: "alice-dev.com",
    bio: "Passionate frontend developer with 5+ years of experience in React and modern web technologies.",
    skills: ["React", "TypeScript", "CSS", "JavaScript"],
    status: "Active"
  },
  {
    id: 2,
    name: "Bob Smith",
    role: "Backend Engineer",
    company: "DataFlow",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    email: "bob@dataflow.com",
    phone: "+1 (555) 234-5678",
    location: "New York, NY",
    website: "bobsmith.dev",
    bio: "Full-stack engineer specializing in scalable backend systems and cloud architecture.",
    skills: ["Node.js", "Python", "AWS", "Docker"],
    status: "Active"
  },
  {
    id: 3,
    name: "Carol Davis",
    role: "UX Designer",
    company: "DesignHub",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    email: "carol@designhub.com",
    phone: "+1 (555) 345-6789",
    location: "Austin, TX",
    website: "caroldesigns.co",
    bio: "Creative UX designer focused on user-centered design and accessibility.",
    skills: ["Figma", "Sketch", "Prototyping", "User Research"],
    status: "Away"
  },
  {
    id: 4,
    name: "David Wilson",
    role: "DevOps Engineer",
    company: "CloudTech",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    email: "david@cloudtech.com",
    phone: "+1 (555) 456-7890",
    location: "Seattle, WA",
    website: "davidops.io",
    bio: "DevOps specialist with expertise in CI/CD, containerization, and cloud infrastructure.",
    skills: ["Kubernetes", "Jenkins", "Terraform", "Linux"],
    status: "Active"
  },
  {
    id: 5,
    name: "Eva Martinez",
    role: "Product Manager",
    company: "InnovateLab",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face",
    email: "eva@innovatelab.com",
    phone: "+1 (555) 567-8901",
    location: "Los Angeles, CA",
    website: "evapm.com",
    bio: "Strategic product manager with a track record of launching successful digital products.",
    skills: ["Product Strategy", "Analytics", "Agile", "Roadmapping"],
    status: "Active"
  },
  {
    id: 6,
    name: "Frank Brown",
    role: "Data Scientist",
    company: "AIVentures",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    email: "frank@aiventures.com",
    phone: "+1 (555) 678-9012",
    location: "Boston, MA",
    website: "frankdata.ai",
    bio: "Data scientist passionate about machine learning and predictive analytics.",
    skills: ["Python", "R", "TensorFlow", "SQL"],
    status: "Active"
  },
  {
    id: 7,
    name: "Grace Lee",
    role: "Mobile Developer",
    company: "AppStudio",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    email: "grace@appstudio.com",
    phone: "+1 (555) 789-0123",
    location: "Chicago, IL",
    website: "graceapps.dev",
    bio: "Mobile app developer creating beautiful and performant iOS and Android applications.",
    skills: ["React Native", "Swift", "Kotlin", "Flutter"],
    status: "Away"
  },
  {
    id: 8,
    name: "Henry Kim",
    role: "Security Engineer",
    company: "SecureNet",
    avatar: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150&h=150&fit=crop&crop=face",
    email: "henry@securenet.com",
    phone: "+1 (555) 890-1234",
    location: "Denver, CO",
    website: "henrysec.com",
    bio: "Cybersecurity expert specializing in application security and threat analysis.",
    skills: ["Penetration Testing", "OWASP", "Security Auditing", "Cryptography"],
    status: "Active"
  }
]

// Duplicate the profiles 3 times with unique IDs
const profilesData = [
  ...baseProfilesData,
  ...baseProfilesData.map(profile => ({ ...profile, id: profile.id + 8 })),
  ...baseProfilesData.map(profile => ({ ...profile, id: profile.id + 16 })),
  ...baseProfilesData.map(profile => ({ ...profile, id: profile.id + 16 })),
  ...baseProfilesData.map(profile => ({ ...profile, id: profile.id + 16 })),
  ...baseProfilesData.map(profile => ({ ...profile, id: profile.id + 16 })),
  ...baseProfilesData.map(profile => ({ ...profile, id: profile.id + 16 })),
  ...baseProfilesData.map(profile => ({ ...profile, id: profile.id + 16 })),
  ...baseProfilesData.map(profile => ({ ...profile, id: profile.id + 16 })),
  ...baseProfilesData.map(profile => ({ ...profile, id: profile.id + 16 })),
  
]

interface ProfileCardsProps {
  itemsPerPage?: number
}

export default function ProfileCards2({ itemsPerPage = 3 }: ProfileCardsProps) {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(profilesData.length / itemsPerPage)
  
  const currentProfiles = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return profilesData.slice(startIndex, endIndex)
  }, [currentPage, itemsPerPage])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'Active':
        return 'default'
      case 'Away':
        return 'secondary'
      default:
        return 'outline'
    }
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }
  
  const getPageNumbers = () => {
    if (totalPages <= 10) {
      // Show all pages if total is 10 or less
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    } else {
      // Dynamic pagination for more than 10 pages
      const pages: (number | string)[] = []
      
      if (currentPage <= 8) {
        // Keep showing first 8 pages until page 8
        for (let i = 1; i <= 8; i++) {
          pages.push(i)
        }
        pages.push('...')
        pages.push(totalPages)
      } else if (currentPage >= totalPages - 7) {
        // Show first page, ellipsis, then all remaining pages (8 or fewer)
        pages.push(1)
        pages.push('...')
        for (let i = totalPages - 7; i <= totalPages; i++) {
          pages.push(i)
        }
      } else {
        // Show sliding window - calculate which window of 6 pages to show
        const windowStart = Math.floor((currentPage - 9) / 6) * 6 + 9
        
        pages.push(1)
        pages.push('...')
        for (let i = windowStart; i <= windowStart + 5; i++) {
          pages.push(i)
        }
        pages.push('...')
        pages.push(totalPages)
      }
      
      return pages
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Team Profiles</h1>
        <p className="text-gray-600">Meet our talented team members</p>
      </div>

      {/* Profile Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {currentProfiles.map((profile) => (
          <Card key={profile.id} className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader className="pb-4">
              <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={profile.avatar} alt={profile.name} />
                  <AvatarFallback className="text-lg font-semibold">
                    {getInitials(profile.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{profile.name}</CardTitle>
                    <Badge variant={getStatusBadgeVariant(profile.status)}>
                      {profile.status}
                    </Badge>
                  </div>
                  <CardDescription className="text-sm font-medium text-blue-600 mt-1">
                    {profile.role}
                  </CardDescription>
                  <p className="text-sm text-gray-500">{profile.company}</p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pb-4">
              <p className="text-gray-700 text-sm mb-4 line-clamp-2">{profile.bio}</p>
              
              {/* Contact Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Mail className="h-4 w-4" />
                  <span className="truncate">{profile.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Phone className="h-4 w-4" />
                  <span>{profile.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Globe className="h-4 w-4" />
                  <span className="truncate">{profile.website}</span>
                </div>
              </div>

              {/* Skills */}
              <div>
                <p className="text-sm font-medium text-gray-900 mb-2">Skills</p>
                <div className="flex flex-wrap gap-1">
                  {profile.skills.slice(0, 3).map((skill, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {profile.skills.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{profile.skills.length - 3}
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>

            <CardFooter className="pt-0">
              <div className="flex space-x-2 w-full">
                <Button variant="default" size="sm" className="flex-1">
                  View Profile
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  Contact
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col items-center space-y-4">
          <p className="text-sm text-gray-600">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, profilesData.length)} of {profilesData.length} profiles
          </p>
          
          <Pagination>
            <PaginationContent>
              {/* Previous Button */}
              <PaginationItem>
                <PaginationPrevious 
                  href="#" 
                  onClick={(e) => {
                    e.preventDefault()
                    if (currentPage > 1) handlePageChange(currentPage - 1)
                  }}
                  className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                />
              </PaginationItem>

              {/* Page Numbers */}
              {getPageNumbers().map((page, index) => (
                typeof page === 'number' ? (
                  <PaginationItem key={index}>
                    <PaginationLink
                      href="#"
                      isActive={page === currentPage}
                      onClick={(e) => {
                        e.preventDefault()
                        handlePageChange(page)
                      }}
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ) : (
                  <PaginationItem key={index}>
                    <PaginationEllipsis />
                  </PaginationItem>
                )
              ))}
              {/* Next Button */}
              <PaginationItem>
                <PaginationNext 
                  href="#" 
                  onClick={(e) => {
                    e.preventDefault()
                    if (currentPage < totalPages) handlePageChange(currentPage + 1)
                  }}
                  className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  )
}