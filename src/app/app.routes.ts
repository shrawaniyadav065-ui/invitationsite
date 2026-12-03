import { Routes } from '@angular/router';
import { ContactUs } from './guest/guest/guest/contact-us/contact-us';
import { Layout } from './guest/guest/guest/layout/layout';
import { UserDashboard } from './user/user/user/user-dashboard/user-dashboard';
import { AdminDashboard } from './admin/admin/admin/admin-dashboard/admin-dashboard';
import { Component } from '@angular/core';
import { InvitationCategories } from './guest/guest/guest/invitation-categories/invitation-categories';
import { AboutUs } from './guest/guest/guest/about-us/about-us';
import { ViewTemplates } from './guest/guest/guest/view-templates/view-templates';
import { SearchTemplates } from './guest/guest/guest/search-templates/search-templates';
import { TemplateDetails } from './guest/guest/guest/template-details/template-details';
import { Login } from './guest/guest/guest/login/login';
import { Home } from './guest/guest/guest/home/home';
import { GuestLayout } from './guest/guest/guest/layout/guest-layout/guest-layout';
import { Register } from './guest/guest/guest/registration/registration';
import { UserLayout } from './guest/guest/guest/layout/user-layout/user-layout';
import { MyProfile } from './user/user/user/my-profile/my-profile';
import { BrowseTemplates } from './user/user/user/browse-templates/browse-templates';
import { selectedOccasion } from './user/user/user/select-occasion/select-occasion';
import { CreateInvitation } from './user/user/user/create-invitation/create-invitation';
import { EditInvitationText } from './user/user/user/edit-invitation-text/edit-invitation-text';
import { ChangeFontColours } from './user/user/user/change-font-colours/change-font-colours';
import { UploadPhotos } from './user/user/user/upload-photos/upload-photos';
import { SaveInvitation } from './user/user/user/save-invitation/save-invitation';
import { DownloadInvitation } from './user/user/user/download-invitation/download-invitation';
import { MyDesigns } from './user/user/user/my-designs/my-designs';
import { GiveFeedback } from './user/user/user/give-feedback/give-feedback';
import { Logout } from './user/user/user/logout/logout';
import { AdminLayout } from './guest/guest/guest/layout/admin-layout/admin-layout';
import { AdminLogin } from './admin/admin/admin/admin-login/admin-login';
import { ManageTemplates } from './admin/admin/admin/manage-templates/manage-templates';
import { ManageCategories } from './admin/admin/admin/manage-categories/manage-categories';
import { ManageUsers } from './admin/admin/admin/manage-users/manage-users';
import { ManageInvitations } from './admin/admin/admin/manage-invitations/manage-invitations';
import { ManageUploadedDesigns } from './admin/admin/admin/manage-uploaded-designs/manage-uploaded-designs';
import { ManageFedback } from './admin/admin/admin/manage-fedback/manage-fedback';
import { GenerateReports } from './admin/admin/admin/generate-reports/generate-reports';

export const routes: Routes = [
    {
        path: '',
        component: GuestLayout,
        children: [
            { path: 'browse-templates', component: BrowseTemplates },
            { path: '', component: Home },
            { path: 'about-us', component: AboutUs },
            { path: 'view-templates', component: ViewTemplates },
            { path: 'invitation-categories', component: InvitationCategories },
            { path: 'search-templates', component: SearchTemplates },
            { path: 'template-details', component: TemplateDetails },
            { path: 'login', component: Login },
            { path: 'registration', component: Register },
            { path: 'contact-us', component: ContactUs },
        ]
    },
    {
        path: 'user',
        component: UserLayout,
        children: [
            { path: '', component: Home },
            { path: 'user-dashboard', component: UserDashboard },
            { path: 'my-profile', component: MyProfile },
            { path: 'browse-templates', component: BrowseTemplates },
            { path: 'select-occasion', component: selectedOccasion },
            { path: 'create-invitation', component: CreateInvitation },
            { path: 'edit-invitation-text', component: EditInvitationText },
            { path: 'change-font-colours', component: ChangeFontColours },
            { path: 'upload-photos', component: UploadPhotos },
            { path: 'save-invitation', component: SaveInvitation },
            { path: 'download-invitation', component: DownloadInvitation },
            { path: 'my-designs', component: MyDesigns },
            { path: 'give-feedback', component: GiveFeedback },
            { path: 'logout', component: Logout },
        ]
    },
    {
        path: 'admin',
        component: AdminLayout,
        children: [
            { path: '', component: Home },
            { path: 'admin-login', component: AdminLogin },
            { path: 'admin-dashboard', component: AdminDashboard },
            { path: 'manage-templates', component: ManageTemplates },
            { path: 'manage-categories', component: ManageCategories },
            { path: 'manage-users', component: ManageUsers },
            { path: 'manage-invitations', component: ManageInvitations },
            { path: 'manage-uploaded-designs', component: ManageUploadedDesigns },
            { path: 'manage-feedback', component: ManageFedback },
            { path: 'generate-reports', component: GenerateReports },
            { path: 'logout', component: Logout },
        ]

    }
];
