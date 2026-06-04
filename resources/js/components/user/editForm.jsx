import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

export default function EditForm({
    form = {},
    onChange,
    onSubmit,
    onCancel,
    isSubmitting = false,
    errors = {},
    submitLabel = 'Update User',
    submittingLabel = 'Updating...',
}) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Edit User</CardTitle>
                <CardDescription>Update user details. Leave password fields empty to keep the current password.</CardDescription>
            </CardHeader>
            <Separator />

            <form onSubmit={onSubmit}>
                <CardContent className="space-y-6 pt-6">
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="edit-user-name">User Name</Label>
                            <Input
                                id="edit-user-name"
                                name="name"
                                value={form.name || ''}
                                onChange={onChange}
                                placeholder="e.g. John Doe"
                            />
                            {errors.name && <p className="text-xs text-destructive">{errors.name[0]}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="edit-user-company-name">Company Name</Label>
                            <Input
                                id="edit-user-company-name"
                                name="company_name"
                                value={form.company_name || ''}
                                onChange={onChange}
                                placeholder="e.g. Acme Inc."
                            />
                            {errors.company_name && <p className="text-xs text-destructive">{errors.company_name[0]}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="edit-user-email">Email</Label>
                            <Input
                                id="edit-user-email"
                                name="email"
                                type="email"
                                value={form.email || ''}
                                onChange={onChange}
                                placeholder="e.g. john@example.com"
                            />
                            {errors.email && <p className="text-xs text-destructive">{errors.email[0]}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="edit-user-phone-number">Phone Number</Label>
                            <Input
                                id="edit-user-phone-number"
                                name="phone_number"
                                type="text"
                                value={form.phone_number || ''}
                                onChange={onChange}
                                placeholder="+1 555 123 4567"
                            />
                            {errors.phone_number && <p className="text-xs text-destructive">{errors.phone_number[0]}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="edit-user-password">New Password</Label>
                            <Input
                                id="edit-user-password"
                                name="password"
                                type="password"
                                value={form.password || ''}
                                onChange={onChange}
                                placeholder="Leave empty to keep existing"
                            />
                            {errors.password && <p className="text-xs text-destructive">{errors.password[0]}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="edit-confirm-password">Confirm New Password</Label>
                            <Input
                                id="edit-confirm-password"
                                name="c_password"
                                type="password"
                                value={form.c_password || ''}
                                onChange={onChange}
                                placeholder="Repeat new password"
                            />
                            {errors.c_password && <p className="text-xs text-destructive">{errors.c_password[0]}</p>}
                        </div>
                    </div>
                </CardContent>

                <Separator />

                <CardFooter className="flex justify-end gap-3 pt-6">
                    <Button variant="outline" onClick={onCancel} type="button" disabled={isSubmitting}>
                        Cancel
                    </Button>
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? submittingLabel : submitLabel}
                    </Button>
                </CardFooter>
            </form>
        </Card>
    );
}
