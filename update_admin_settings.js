const fs = require('fs');

const filepath = 'e:/Galib Bhai/src/app/admin/settings/page.tsx';
let content = fs.readFileSync(filepath, 'utf8');

const newJsx = `
        <hr style={{ margin: "40px 0", borderColor: "#e5e7eb" }} />

        <h3>Homepage - About Us Section</h3>
        <div className="admin-form-group">
          <label>About Subtitle</label>
          <input className="admin-input" {...register("aboutSubtitle")} />
        </div>
        <div className="admin-form-group">
          <label>About Title</label>
          <input className="admin-input" {...register("aboutTitle")} />
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '15px' }}>
          <div className="admin-form-group" style={{ marginBottom: 0 }}>
            <label>Button Text</label>
            <input className="admin-input" {...register("aboutButtonText")} />
          </div>
          <div className="admin-form-group" style={{ marginBottom: 0 }}>
            <label>Button Link</label>
            <input className="admin-input" {...register("aboutButtonLink")} />
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
          <ImageUploadField
            label="Left Image (Woman with phone)"
            currentUrl={homeImages.aboutImg1 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699455725d72d57dfa658881_about-1.avif"}
            onFileSelect={(file) => handleFileSelect("aboutImg1", file)}
          />
          <ImageUploadField
            label="Right Image (Modern House)"
            currentUrl={homeImages.aboutImg2 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699455a81a33870b9d4fceb7_about-2.avif"}
            onFileSelect={(file) => handleFileSelect("aboutImg2", file)}
          />
        </div>

        <h4 style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>About Statistics</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="admin-form-group">
            <label>Stat 1 Number</label>
            <input className="admin-input" {...register("aboutStat1Num")} />
          </div>
          <div className="admin-form-group">
            <label>Stat 1 Text</label>
            <input className="admin-input" {...register("aboutStat1Text")} />
          </div>
          <div className="admin-form-group">
            <label>Stat 2 Number</label>
            <input className="admin-input" {...register("aboutStat2Num")} />
          </div>
          <div className="admin-form-group">
            <label>Stat 2 Text</label>
            <input className="admin-input" {...register("aboutStat2Text")} />
          </div>
          <div className="admin-form-group">
            <label>Stat 3 Number</label>
            <input className="admin-input" {...register("aboutStat3Num")} />
          </div>
          <div className="admin-form-group">
            <label>Stat 3 Text</label>
            <input className="admin-input" {...register("aboutStat3Text")} />
          </div>
        </div>

`;

if (!content.includes('Homepage - About Us Section')) {
  content = content.replace('<h3>Partners Section</h3>', newJsx + '<h3>Partners Section</h3>');
  fs.writeFileSync(filepath, content);
  console.log('Successfully injected About Us form.');
} else {
  console.log('Form already injected.');
}
