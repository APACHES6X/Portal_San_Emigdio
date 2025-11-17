import React, { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Row, Col, Input, Empty, Spin, Button, Popconfirm, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { ArticleCard } from '../../components/articles/ArticleCard';
import { ArticleModal } from '../../components/articles/ArticleModal';
import { articleService } from '../../services/articleService';
import { Article, ArticleFormData } from '../../types/article';
import './ArticlesPage.css';

const { Search } = Input;

export const ArticlesPage: React.FC = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);
    const [modalLoading, setModalLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedArticle, setSelectedArticle] = useState<Article | undefined>();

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
            message.error('Error al cargar los artículos');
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
            message.error('Error al descargar el artículo');
        }
    };

    const handleCreate = async (values: ArticleFormData) => {
        setModalLoading(true);
        try {
            await articleService.create(values);
            await loadArticles();
            setModalVisible(false);
            message.success('Artículo creado exitosamente');
        } catch (error) {
            console.error('Error creating article:', error);
            message.error('Error al crear el artículo');
        } finally {
            setModalLoading(false);
        }
    };

    const handleUpdate = async (values: ArticleFormData) => {
        if (!selectedArticle) return;
        
        setModalLoading(true);
        try {
            await articleService.update(selectedArticle.articuloid, values);
            await loadArticles();
            setModalVisible(false);
            setSelectedArticle(undefined);
            message.success('Artículo actualizado exitosamente');
        } catch (error) {
            console.error('Error updating article:', error);
            message.error('Error al actualizar el artículo');
        } finally {
            setModalLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        try {
            await articleService.delete(id);
            await loadArticles();
            message.success('Artículo eliminado exitosamente');
        } catch (error) {
            console.error('Error deleting article:', error);
            message.error('Error al eliminar el artículo');
        }
    };

    const openEditModal = (article: Article) => {
        setSelectedArticle(article);
        setModalVisible(true);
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
                <Navbar />
                <div className="articles-header">
                    <h1>Artículos Científicos</h1>
                    <p>Explora nuestra colección de artículos científicos sobre medio ambiente y sostenibilidad</p>
                    
                    <div className="articles-actions">
                        <Search
                            placeholder="Buscar artículos por título, resumen o palabras clave"
                            allowClear
                            enterButton="Buscar"
                            size="large"
                            value={searchTerm}
                            onChange={(e) => handleSearch(e.target.value)}
                            className="articles-search"
                        />
                        
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            onClick={() => {
                                setSelectedArticle(undefined);
                                setModalVisible(true);
                            }}
                        >
                            Nuevo Artículo
                        </Button>
                    </div>
                </div>

                <div className="articles-content">
                    {filteredArticles.length > 0 ? (
                        <Row gutter={[24, 24]}>
                            {filteredArticles.map(article => (
                                <Col xs={24} sm={24} md={12} lg={8} key={article.articuloid}>
                                    <div className="article-card-container">
                                        <ArticleCard 
                                            article={article}
                                            onDownload={handleDownload}
                                        />
                                        <div className="article-card-actions">
                                            <Button
                                                type="primary"
                                                icon={<EditOutlined />}
                                                onClick={() => openEditModal(article)}
                                            />
                                            <Popconfirm
                                                title="¿Estás seguro de eliminar este artículo?"
                                                onConfirm={() => handleDelete(article.articuloid)}
                                                okText="Sí"
                                                cancelText="No"
                                            >
                                                <Button
                                                    type="primary"
                                                    danger
                                                    icon={<DeleteOutlined />}
                                                />
                                            </Popconfirm>
                                        </div>
                                    </div>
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

                <ArticleModal
                    visible={modalVisible}
                    article={selectedArticle}
                    onClose={() => {
                        setModalVisible(false);
                        setSelectedArticle(undefined);
                    }}
                    onSubmit={selectedArticle ? handleUpdate : handleCreate}
                    loading={modalLoading}
                />
            </div>
        );
    };

export default ArticlesPage;