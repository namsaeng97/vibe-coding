"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Mail, Github, Linkedin, ExternalLink } from "lucide-react";

interface Project {
  id: number;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  technologies: string[];
  features: string[];
  demoUrl?: string;
  githubUrl?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "웹 애플리케이션",
    shortDescription: "현대적인 웹 애플리케이션 개발 프로젝트입니다. 반응형 디자인과 사용자 경험을 중시한 프로젝트입니다.",
    fullDescription: "이 프로젝트는 최신 웹 기술을 활용하여 개발된 현대적인 웹 애플리케이션입니다. 사용자 중심의 디자인과 뛰어난 성능을 제공하며, 다양한 디바이스에서 완벽하게 작동합니다. 실시간 데이터 처리, 사용자 인증, 그리고 직관적인 UI/UX를 구현했습니다.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    technologies: ["React", "Next.js", "TypeScript"],
    features: [
      "반응형 디자인으로 모든 디바이스 지원",
      "실시간 데이터 동기화",
      "사용자 인증 및 권한 관리",
      "직관적인 사용자 인터페이스",
      "빠른 로딩 속도와 최적화된 성능"
    ],
    demoUrl: "#",
    githubUrl: "#"
  },
  {
    id: 2,
    title: "모바일 앱",
    shortDescription: "크로스 플랫폼 모바일 애플리케이션 개발 프로젝트입니다. 직관적인 UI/UX를 제공합니다.",
    fullDescription: "React Native를 활용한 크로스 플랫폼 모바일 애플리케이션입니다. iOS와 Android 모두에서 네이티브 수준의 성능을 제공하며, 사용자 친화적인 인터페이스를 구현했습니다. 오프라인 모드 지원, 푸시 알림, 그리고 부드러운 애니메이션을 특징으로 합니다.",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop",
    technologies: ["React", "Node.js"],
    features: [
      "크로스 플랫폼 지원 (iOS & Android)",
      "오프라인 모드 지원",
      "푸시 알림 기능",
      "부드러운 애니메이션 및 전환 효과",
      "네이티브 수준의 성능"
    ],
    demoUrl: "#",
    githubUrl: "#"
  },
  {
    id: 3,
    title: "데이터 분석 플랫폼",
    shortDescription: "빅데이터 분석 및 시각화 플랫폼입니다. 실시간 데이터 처리와 인사이트 제공이 가능합니다.",
    fullDescription: "대규모 데이터를 처리하고 시각화하는 종합적인 데이터 분석 플랫폼입니다. 실시간 데이터 스트리밍, 고급 분석 알고리즘, 그리고 인터랙티브한 대시보드를 제공합니다. 기업의 의사결정을 지원하는 강력한 인사이트를 제공합니다.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
    technologies: ["Vue.js", "Python"],
    features: [
      "실시간 데이터 스트리밍 및 처리",
      "인터랙티브한 데이터 시각화",
      "고급 분석 알고리즘 적용",
      "대용량 데이터 처리 최적화",
      "사용자 정의 대시보드 생성"
    ],
    demoUrl: "#",
    githubUrl: "#"
  }
];

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground">
              바이브 코딩
            </h2>
            <div className="hidden gap-6 md:flex">
              <a href="#about" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                소개
              </a>
              <a href="#projects" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                프로젝트
              </a>
              <a href="#skills" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                기술 스택
              </a>
              <a href="#contact" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                연락처
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="flex flex-col items-center text-center">
          <div className="mb-8 relative">
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-primary/20 shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces"
                alt="프로필 사진"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
          <h1 className="mb-6 text-5xl font-bold leading-tight text-foreground md:text-6xl lg:text-7xl">
            안녕하세요,
            <br />
            개발자입니다
          </h1>
          <p className="mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
            창의적인 아이디어를 현실로 만들어가는 개발자입니다.
            <br />
            다양한 프로젝트를 통해 성장하고 있습니다.
          </p>
          <div className="flex gap-4">
            <Button asChild size="lg">
              <a href="#projects">프로젝트 보기</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#contact">연락하기</a>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="mb-12 text-center text-4xl font-bold text-foreground">
          소개
        </h2>
        <div className="mx-auto max-w-5xl">
          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-64 md:h-auto">
                <Image
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop"
                  alt="코딩 작업 중"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="pt-6 flex flex-col justify-center">
                <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                  개발에 대한 열정과 지속적인 학습을 통해 더 나은 개발자가 되기 위해 노력하고 있습니다.
                  사용자 경험을 중시하며, 깔끔하고 효율적인 코드를 작성하는 것을 목표로 합니다.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  다양한 프로젝트를 통해 실무 경험을 쌓아가고 있으며,
                  새로운 기술을 배우고 적용하는 것을 즐깁니다.
                </p>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="mb-12 text-center text-4xl font-bold text-foreground">
          프로젝트
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card 
              key={project.id} 
              className="group transition-all hover:shadow-lg overflow-hidden cursor-pointer"
              onClick={() => handleProjectClick(project)}
            >
              <div className="relative h-48 w-full">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>
                  {project.shortDescription}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex gap-4">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleProjectClick(project);
                  }}
                  className="flex items-center gap-2"
                >
                  자세히 보기 <ExternalLink className="h-4 w-4" />
                </Button>
                {project.githubUrl && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    asChild
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                      GitHub <Github className="h-4 w-4" />
                    </a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Project Detail Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            {selectedProject && (
              <>
                <DialogHeader>
                  <div className="relative w-full h-64 mb-4 rounded-lg overflow-hidden">
                    <Image
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <DialogTitle className="text-2xl">{selectedProject.title}</DialogTitle>
                  <DialogDescription className="text-base">
                    {selectedProject.fullDescription}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-6 mt-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">주요 기능</h3>
                    <ul className="space-y-2">
                      {selectedProject.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">기술 스택</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-sm">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    {selectedProject.demoUrl && (
                      <Button asChild>
                        <a href={selectedProject.demoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                          데모 보기 <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    {selectedProject.githubUrl && (
                      <Button variant="outline" asChild>
                        <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                          <Github className="h-4 w-4" />
                          GitHub
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </section>

      {/* Skills Section */}
      <section id="skills" className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="mb-12 text-center text-4xl font-bold text-foreground">
          기술 스택
        </h2>
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="overflow-hidden">
              <div className="relative h-32 w-full">
                <Image
                  src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop"
                  alt="Frontend 개발"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-center">Frontend</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-sm text-muted-foreground">
                  React, Next.js, TypeScript, Tailwind CSS
                </p>
              </CardContent>
            </Card>
            <Card className="overflow-hidden">
              <div className="relative h-32 w-full">
                <Image
                  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop"
                  alt="Backend 개발"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-center">Backend</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-sm text-muted-foreground">
                  Node.js, Express, Python, REST API
                </p>
              </CardContent>
            </Card>
            <Card className="overflow-hidden">
              <div className="relative h-32 w-full">
                <Image
                  src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop"
                  alt="개발 도구"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-center">Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-sm text-muted-foreground">
                  Git, GitHub, VS Code, Docker
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="mb-12 text-center text-4xl font-bold text-foreground">
          연락처
        </h2>
        <div className="mx-auto max-w-2xl">
          <Card>
            <CardContent className="pt-6">
              <p className="mb-6 text-center text-lg text-muted-foreground">
                프로젝트 협업이나 문의사항이 있으시면 언제든지 연락주세요.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button variant="outline" asChild>
                  <a href="mailto:your-email@example.com" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    이메일
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <p className="text-center text-sm text-muted-foreground">
            © 2024 바이브 코딩. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
