import React, { useEffect, useState } from 'react';
import { Row, Col, Input, Empty, Spin } from 'antd';
import { ArticleCard } from '../../components/articles/ArticleCard';
import { articleService } from '../../services/articleService';
import { Article } from '../../types/article';
import './ArticlesPage.css';

const { Search } = Input;

export const Articles: React.FC = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadArticles();
    }, []);

    const loadArticles = async () => {
        try {
            const data = await articleService.getAll();
            setArticles(data);
            setFilteredArticles(data);
        } catch (error) {
            console.error('Error loading articles:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (value: string) => {
        setSearchTerm(value);
        const filtered = articles.filter(article => 
            article.titulo.toLowerCase().includes(value.toLowerCase()) ||
            article.resumen?.toLowerCase().includes(value.toLowerCase()) ||
            article.palabrasclave?.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredArticles(filtered);
    };

    const handleDownload = async (id: number) => {
        try {
            const blob = await articleService.downloadArticle(id);
            const article = articles.find(a => a.articuloid === id);
            
            // Create a download link
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${article?.titulo || 'article'}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error downloading article:', error);
        }
    };

    if (loading) {
        return (
            <div className="articles-loading">
                <Spin size="large" />
            </div>
        );
    }

    return (
        <div className="articles-page">
            <div className="articles-header">
                <h1>Artículos Científicos</h1>
                <p>Explora nuestra colección de artículos científicos sobre medio ambiente y sostenibilidad</p>
                
                <Search
                    placeholder="Buscar artículos por título, resumen o palabras clave"
                    allowClear
                    enterButton="Buscar"
                    size="large"
                    value={searchTerm}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="articles-search"
                />
            </div>

            <div className="articles-content">
                {filteredArticles.length > 0 ? (
                    <Row gutter={[24, 24]}>
                        {filteredArticles.map(article => (
                            <Col xs={24} sm={24} md={12} lg={8} key={article.articuloid}>
                                <ArticleCard 
                                    article={article}
                                    onDownload={handleDownload}
                                />
                            </Col>
                        ))}
                    </Row>
                ) : (
                    <Empty 
                        description="No se encontraron artículos"
                        className="articles-empty"
                    />
                )}
            </div>
        </div>
    );
};
export default Articles;