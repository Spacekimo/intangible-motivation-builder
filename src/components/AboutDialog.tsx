import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Info, User, ExternalLink, MessageCircle, Globe, FileText, Linkedin } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

export const AboutDialog: React.FC = () => {
  const { t } = useTranslation();
  
  return <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="default" className="gap-2 bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white font-medium shadow-md">
          <Info className="w-5 h-5" />
          {t('about.title')}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        
        
        <div className="space-y-6">
          {/* About the Project */}
          <div>
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              {t('about.aboutProject')}
            </h4>
            <div className="prose prose-sm max-w-none text-foreground">
              <p className="mb-4">
                {t('about.projectDescription1')}
              </p>
              <p className="mb-4">
                {t('about.projectDescription2')}
              </p>
              <p>
                {t('about.projectDescription3')}
              </p>
            </div>
          </div>

          <Separator />

          {/* References & Methodology */}
          <div>
            <h4 className="font-semibold mb-3">{t('about.referencesTitle')}</h4>
            <div className="grid gap-3">
              <div className="flex items-start gap-2">
                <Badge variant="outline" className="bg-primary/10 text-primary">{t('about.sdtLabel')}</Badge>
                <div className="text-sm">
                  {t('about.sdtDescription')}
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Badge variant="outline" className="bg-accent/10 text-accent">{t('about.agtLabel')}</Badge>
                <div className="text-sm">
                  {t('about.agtDescription')}
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Badge variant="outline" className="bg-secondary/10">{t('about.etLabel')}</Badge>
                <div className="text-sm">
                  {t('about.etDescription')}
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Badge variant="outline" className="bg-muted">{t('about.othersLabel')}</Badge>
                <div className="text-sm">
                  {t('about.othersDescription')}
                </div>
              </div>
            </div>
            
            <div className="p-3 bg-background/50 rounded-lg border mt-4">
              <p className="text-sm text-muted-foreground">
                {t('about.hybridNote')}
              </p>
            </div>
          </div>

          <Separator />

          {/* External Resources */}
          <div>
            <h4 className="font-semibold mb-3">{t('about.externalResources')}</h4>
            <div className="space-y-3">
              <div>
                <h6 className="font-medium mb-2">{t('about.learnMore')}</h6>
                <div className="space-y-2">
                  <a href="https://en.wikipedia.org/wiki/Self-determination_theory" target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    {t('about.sdtWikipedia')}
                  </a>
                  <a href="https://selfdeterminationtheory.org/" target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    {t('about.sdtWebsite')}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* About the Author */}
          <div>
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <User className="w-4 h-4" />
              {t('about.aboutAuthor')}
            </h4>
            <div className="space-y-4">
              <div>
                <h5 className="font-medium text-primary mb-2">{t('about.authorName')}</h5>
                <p className="text-sm text-muted-foreground mb-3">
                  {t('about.authorBio')}
                </p>
              </div>
              
              <div>
                <h6 className="font-medium mb-2">{t('about.expertise')}</h6>
                <div className="flex flex-wrap gap-2">
                  {['OKR Framework', 'Agile Coaching', 'PMO Design', 'Team Metrics', 'Monte Carlo', 'Throughput Analysis', 'Coaching', 'Org Design', 'Facilitation'].map(skill => <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>)}
                </div>
              </div>
              
              <div>
                <h6 className="font-medium mb-3">{t('about.contactLinks')}</h6>
                <div className="grid gap-3">
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-4 h-4 text-primary" />
                    <div>
                      <div className="text-sm font-medium">{t('about.linkedinProfile')}</div>
                      <a href="https://www.linkedin.com/in/maratkinyabulatov/" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1">
                        linkedin.com/in/maratkinyabulatov <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-primary" />
                    <div>
                      <div className="text-sm font-medium">{t('about.telegramContact')}</div>
                      <a href="https://t.me/eskeemo" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1">
                        @eskeemo <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-primary" />
                    <div>
                      <div className="text-sm font-medium">{t('about.telegramBlog')}</div>
                      <a href="https://t.me/predictableteam" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1">
                        @predictableteam <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-primary" />
                    <div>
                      <div className="text-sm font-medium">{t('about.professionalLinks')}</div>
                      <div className="space-y-1">
                        <a href="https://habr.com/ru/users/Eskimo/" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1 block">
                          {t('about.habrPublications')} <ExternalLink className="w-3 h-3" />
                        </a>
                        <a href="https://getmentor.dev/mentor/marat-kiniabulatov-2053" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1 block">
                          {t('about.getMentorProfile')} <ExternalLink className="w-3 h-3" />
                        </a>
                        <a href="https://kiniabulatov.com" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1 block">
                          {t('about.personalBlog')} <ExternalLink className="w-3 h-3" />
                        </a>
                        <a href="https://predictable.team" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1 block">
                          {t('about.predictableTeam')} <ExternalLink className="w-3 h-3" />
                        </a>
                        <a href="https://medium.com/@eskimo" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1 block">
                          {t('about.mediumArticles')} <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>;
};