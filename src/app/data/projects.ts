import { Project } from '../models/project';

export const PROJECTS: Project[] = [
    {
        id: 'sample-1',
        title: '範例作品一',
        description: '這裡放一兩句話的作品簡介。',
        image: 'https://placehold.co/600x400?text=Project+1',
        tags: ['Angular', 'Bootstrap'],
        demoUrl: 'https://example.com',
        githubUrl: 'https://github.com/SuyangAlex'
    },
    {
        id: 'sample-2',
        title: '範例作品二',
        description: '這個作品沒有 Demo，用來測試按鈕會不會隱藏。',
        image: 'https://placehold.co/600x400?text=Project+2',
        tags: ['JavaScript', 'API'],
        githubUrl: 'https://github.com/SuyangAlex'
    },
    {
        id: 'sample-3',
        title: '範例作品三',
        description: '第三張卡片，用來看三欄排版的效果。',
        image: 'https://placehold.co/600x400?text=Project+3',
        tags: ['SCSS'],
        demoUrl: 'https://example.com'
    }
];